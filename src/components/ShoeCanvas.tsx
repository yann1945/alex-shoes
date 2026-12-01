"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface ShoePalette {
  upper: string;
  upper2: string;
  sole: string;
  accent: string;
}

type Status = "loading" | "ready" | "error";

/** Band cut lines as a fraction of model height: outsole below 0.19, midsole to 0.32. */
const SOLE_LINE = 0.19;
const MID_LINE = 0.32;

interface Api {
  reset: () => void;
  zoom: (dir: 1 | -1) => void;
  spin: () => void;
  toggle: () => void;
}

/**
 * Split the single-material sneaker mesh into three height bands so the colourway
 * drives outsole / midsole / upper independently while every band keeps the baked
 * 2K atlas (base colour, roughness, metalness, normal).
 *
 * Group index and material index are locked together: 0 = sole, 1 = mid, 2 = upper,
 * the exact order of the `mats` array. Groups are always emitted, even when empty,
 * so one band can never inherit another band's material.
 */
function bucketGeometry(mesh: THREE.Mesh): THREE.BufferGeometry {
  const src = mesh.geometry.index
    ? (mesh.geometry.toNonIndexed() as THREE.BufferGeometry)
    : (mesh.geometry.clone() as THREE.BufferGeometry);

  src.computeBoundingBox();
  const bb = src.boundingBox!;
  const minY = bb.min.y;
  const spanY = Math.max(0.0001, bb.max.y - bb.min.y);

  const pos = src.attributes.position as THREE.BufferAttribute;
  const nor = src.attributes.normal as THREE.BufferAttribute;
  const uv = src.attributes.uv as THREE.BufferAttribute | undefined;

  const buckets = [0, 1, 2].map(() => ({
    p: [] as number[],
    n: [] as number[],
    u: [] as number[],
  }));

  for (let t = 0; t < pos.count / 3; t++) {
    const i0 = t * 3;
    const cy = (pos.getY(i0) + pos.getY(i0 + 1) + pos.getY(i0 + 2)) / 3;
    const h = (cy - minY) / spanY;
    const bucket = buckets[h < SOLE_LINE ? 0 : h < MID_LINE ? 1 : 2];
    for (let k = 0; k < 3; k++) {
      const i = i0 + k;
      bucket.p.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      bucket.n.push(nor.getX(i), nor.getY(i), nor.getZ(i));
      if (uv) bucket.u.push(uv.getX(i), uv.getY(i));
    }
  }

  const out = new THREE.BufferGeometry();
  const P: number[] = [];
  const N: number[] = [];
  const U: number[] = [];
  let cursor = 0;

  buckets.forEach((bucket, matIndex) => {
    const count = bucket.p.length / 3;
    out.addGroup(cursor, count, matIndex);
    P.push(...bucket.p);
    N.push(...bucket.n);
    U.push(...bucket.u);
    cursor += count;
  });

  out.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  out.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  if (U.length) out.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));

  src.dispose();
  return out;
}

/**
 * The source atlas is a light, *warm-tinted* neutral bake (mean sRGB ≈ #D3CAB9,
 * hue ≈ 38°, sat ≈ 0.10, p1 ≈ 0.478). Multiplying it raw against a colourway
 * cannot produce that colourway: 0.10 saturation of the bake competes with the
 * palette, and after any black-point stretch the bake's warm bias is amplified
 * (Hyper Blue rendered as rose #D38482 instead of hue 219°).
 *
 * So the atlas is stripped to its *luminance* — baked shading, AO, stitching
 * and normal detail survive, chroma is discarded — then the black point is
 * lifted so the palette value reaches the render instead of being multiplied
 * down to mud. Result: hue comes only from the palette, and it is exact.
 */
function normalizeAtlas(map: THREE.Texture): THREE.Texture | null {
  const img = map.image as (CanvasImageSource & { width?: number; height?: number }) | undefined;
  if (!img || !img.width || !img.height) return null;
  try {
    const scale = Math.min(1, 1024 / Math.max(img.width, img.height));
    const cv = document.createElement("canvas");
    cv.width = Math.max(1, Math.round(img.width * scale));
    cv.height = Math.max(1, Math.round(img.height * scale));
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    const id = ctx.getImageData(0, 0, cv.width, cv.height);
    const d = id.data;
    const BLACK = 0.55;
    const RAMP = 1 / (0.99 - BLACK);
    // 0 = pure luminance (exact palette hue), 1 = keep the bake's own chroma.
    const KEEP_CHROMA = 0.12;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i] / 255;
      const g = d[i + 1] / 255;
      const b = d[i + 2] / 255;
      const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const v = Math.min(1, Math.max(0, (l - BLACK) * RAMP));
      d[i] = Math.round(Math.min(1, Math.max(0, v + (r - l) * KEEP_CHROMA)) * 255);
      d[i + 1] = Math.round(Math.min(1, Math.max(0, v + (g - l) * KEEP_CHROMA)) * 255);
      d[i + 2] = Math.round(Math.min(1, Math.max(0, v + (b - l) * KEEP_CHROMA)) * 255);
    }
    ctx.putImageData(id, 0, 0);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = map.flipY;
    tex.wrapS = map.wrapS;
    tex.wrapT = map.wrapT;
    map.dispose();
    return tex;
  } catch {
    return null;
  }
}

/**
 * Contact shadow: a tight dark core plus a wide soft falloff, painted as a radial
 * gradient. A single flat ShadowMaterial card read as a grey halo instead of an
 * object resting on a surface.
 */
function contactShadowTexture(): THREE.Texture {
  const S = 256;
  const cv = document.createElement("canvas");
  cv.width = S;
  cv.height = S;
  const ctx = cv.getContext("2d")!;
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, "rgba(0,0,0,0.5)");
  g.addColorStop(0.32, "rgba(0,0,0,0.34)");
  g.addColorStop(0.62, "rgba(0,0,0,0.12)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * Backdrop: a warm-white disc fading to transparent, so the product sits in a pool
 * of light instead of on a hard flat field.
 */
function backdropMesh(): THREE.Mesh {
  const S = 256;
  const cv = document.createElement("canvas");
  cv.width = S;
  cv.height = S;
  const ctx = cv.getContext("2d")!;
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.52, "rgba(251,251,253,0.9)");
  g.addColorStop(1, "rgba(245,245,248,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 6),
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  mesh.position.y = -0.0016;
  mesh.rotation.x = -Math.PI / 2;
  mesh.renderOrder = -2;
  return mesh;
}

export default function ShoeCanvas({
  palette,
  spinToken,
  className = "",
}: {
  palette: ShoePalette;
  spinToken: number;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const apiRef = useRef<Api | null>(null);
  const palRef = useRef<ShoePalette>(palette);
  const [status, setStatus] = useState<Status>("loading");
  const [progress, setProgress] = useState(0);
  const [auto, setAuto] = useState(true);
  const [detail, setDetail] = useState<{ tris: number; size: string } | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let disposed = false;
    let autoRotateWanted = !reduce;
    let idleTimer = 0;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 40);
    camera.position.set(0.44, 0.23, 0.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.6 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = !coarse;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.cssText =
      "width:100%;height:100%;display:block;cursor:grab;touch-action:none;outline:none";
    renderer.domElement.setAttribute("role", "img");
    renderer.domElement.setAttribute(
      "aria-label",
      "Model 3D sepatu, bisa diputar dengan drag dan di-zoom dengan scroll",
    );
    host.appendChild(renderer.domElement);

    /* environment — a touch above the room default, so shelves and leather pick
       up a defined horizon instead of flat grey. */
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.025);
    scene.environment = envRT.texture;
    pmrem.dispose();

    /* lights: warm key, cool rim, low bounce. Ratios beat raw intensity —
       key : rim : fill ≈ 1 : 0.55 : 0.25 keeps edges alive without blowing out
       the toe box. */
    scene.add(new THREE.HemisphereLight(0xffffff, 0xffffff, 0.42));

    const key = new THREE.DirectionalLight(0xfffaf2, 2.6);
    key.position.set(-0.5, 0.82, 0.55);
    key.castShadow = !coarse;
    if (key.castShadow) {
      key.shadow.mapSize.set(2048, 2048);
      key.shadow.camera.near = 0.05;
      key.shadow.camera.far = 3;
      key.shadow.camera.left = -0.32;
      key.shadow.camera.right = 0.32;
      key.shadow.camera.top = 0.32;
      key.shadow.camera.bottom = -0.32;
      key.shadow.bias = -0.00035;
      key.shadow.normalBias = 0.004;
      key.shadow.radius = 2.5;
    }
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xeaf1ff, 1.2);
    rim.position.set(0.68, 0.3, -0.62);
    scene.add(rim);

    const kick = new THREE.DirectionalLight(0xffffff, 0.85);
    kick.position.set(-0.7, 0.12, -0.35);
    scene.add(kick);

    const fill = new THREE.DirectionalLight(0xffffff, 0.4);
    fill.position.set(0.35, -0.28, 0.5);
    scene.add(fill);

    /* floor: soft pool of light + contact card, no hard plane edge */
    const pool = backdropMesh();
    scene.add(pool);

    const contact = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: contactShadowTexture(),
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    contact.rotation.x = -Math.PI / 2;
    contact.position.y = 0.0009;
    contact.renderOrder = -1;
    scene.add(contact);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(4, 4),
      new THREE.ShadowMaterial({ opacity: 0.32 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    ground.renderOrder = -1;
    scene.add(ground);

    /* materials — index-locked to bucketGeometry: [sole, mid, upper] */
    const tint = (hex: string) => new THREE.Color(hex);

    const soleMat = new THREE.MeshPhysicalMaterial({
      color: tint(palette.sole),
      roughness: 0.76,
      metalness: 0,
      clearcoat: 0.14,
      clearcoatRoughness: 0.66,
      envMapIntensity: 1.0,
    });
    const midMat = new THREE.MeshPhysicalMaterial({
      color: tint(palette.upper2),
      roughness: 0.38,
      metalness: 0,
      clearcoat: 0.5,
      clearcoatRoughness: 0.26,
      envMapIntensity: 1.2,
    });
    const upperMat = new THREE.MeshPhysicalMaterial({
      color: tint(palette.upper),
      roughness: 0.6,
      metalness: 0,
      sheen: 0.45,
      sheenRoughness: 0.65,
      sheenColor: tint(palette.accent),
      clearcoat: 0.04,
      clearcoatRoughness: 0.6,
      envMapIntensity: 1.15,
    });
    const mats = [soleMat, midMat, upperMat];

    /* controls */
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.065, 0);
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.rotateSpeed = 0.85;
    controls.zoomSpeed = 0.75;
    controls.minPolarAngle = 0.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minDistance = 0.18;
    controls.maxDistance = 1.5;
    controls.autoRotate = autoRotateWanted;
    controls.autoRotateSpeed = 0.85;
    controls.update();

    const onStart = () => {
      window.clearTimeout(idleTimer);
      controls.autoRotate = false;
      renderer.domElement.style.cursor = "grabbing";
    };
    const onEnd = () => {
      renderer.domElement.style.cursor = "grab";
      if (reduce) return;
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (autoRotateWanted) controls.autoRotate = true;
      }, 3200);
    };
    controls.addEventListener("start", onStart);
    controls.addEventListener("end", onEnd);

    /* model */
    const loader = new GLTFLoader();
    let model: THREE.Object3D | null = null;
    let home = camera.position.clone();
    const contactBase = new THREE.Vector2(1, 1);

    const frame = (radius: number) => {
      const vFov = (camera.fov * Math.PI) / 180;
      const dist = (radius / Math.sin(vFov / 2)) * 0.9;
      camera.position.setLength(THREE.MathUtils.clamp(dist, 0.2, 1.35));
      controls.minDistance = dist * 0.55;
      controls.maxDistance = dist * 2.2;
      controls.update();
      home = camera.position.clone();
    };

    loader.load(
      "/models/sneaker.glb",
      (gltf) => {
        if (disposed) return;
        const obj = gltf.scene;
        obj.updateMatrixWorld(true);

        const box = new THREE.Box3().setFromObject(obj);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        // Asset is authored in metres: keep 1:1 scale, sit it on the floor plane.
        obj.position.set(-center.x, -box.min.y, -center.z);

        let tris = 0;
        const reuse: {
          normalMap?: THREE.Texture | null;
          normalScale?: THREE.Vector2;
          roughnessMap?: THREE.Texture | null;
          metalnessMap?: THREE.Texture | null;
        } = {};
        const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        let map: THREE.Texture | null = null;

        obj.traverse((o) => {
          if (!(o instanceof THREE.Mesh)) return;
          o.castShadow = !coarse;
          o.receiveShadow = false;
          const src = o.material as THREE.MeshStandardMaterial;
          if (!map && src.map) {
            src.map.colorSpace = THREE.SRGBColorSpace;
            src.map.anisotropy = maxAniso;
            map = src.map;
          }
          if (!reuse.normalMap && src.normalMap) {
            src.normalMap.anisotropy = maxAniso;
            reuse.normalMap = src.normalMap;
            reuse.normalScale = src.normalScale ? src.normalScale.clone() : undefined;
          }
          if (!reuse.roughnessMap && src.roughnessMap) reuse.roughnessMap = src.roughnessMap;
          if (!reuse.metalnessMap && src.metalnessMap) reuse.metalnessMap = src.metalnessMap;
          tris +=
            (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
        });

        // Neutralise the light bake once; each band then multiplies its own colour.
        let albedo: THREE.Texture | null = map;
        if (map) {
          const fixed = normalizeAtlas(map);
          if (fixed) {
            fixed.anisotropy = maxAniso;
            albedo = fixed;
            host.dataset.atlas = "normalized";
          }
        }

        mats.forEach((m) => {
          m.map = albedo;
          m.normalMap = reuse.normalMap ?? null;
          if (reuse.normalScale) m.normalScale.copy(reuse.normalScale);
          m.roughnessMap = reuse.roughnessMap ?? null;
          m.metalnessMap = reuse.metalnessMap ?? null;
          m.needsUpdate = true;
        });

        obj.traverse((o) => {
          if (!(o instanceof THREE.Mesh)) return;
          o.geometry = bucketGeometry(o);
          o.material = mats;
          o.frustumCulled = false;
        });

        model = obj;
        scene.add(obj);

        // contact card sized to the footprint, a little shallower than it is wide
        const foot = Math.max(size.x, size.z);
        contact.scale.set(foot * 1.3, foot * 1.05, 1);
        contactBase.set(contact.scale.x, contact.scale.y);

        controls.target.set(0, size.y * 0.44, 0);
        frame(Math.max(size.x, size.y, size.z) * 0.6);

        setDetail({
          tris: Math.round(tris),
          size: `${Math.round(size.z * 1000)} x ${Math.round(size.x * 1000)} x ${Math.round(
            size.y * 1000,
          )} mm`,
        });
        setStatus("ready");
      },
      (e) => {
        if (disposed || !e.total) return;
        setProgress(Math.min(99, Math.round((e.loaded / e.total) * 100)));
      },
      () => {
        if (!disposed) setStatus("error");
      },
    );

    /* loop */
    let raf = 0;
    let last = performance.now();
    let spinV = 0;
    const Y = new THREE.Vector3(0, 1, 0);
    const off = new THREE.Vector3();
    const cU = tint(palette.upper);
    const cA = tint(palette.accent);
    const cM = tint(palette.upper2);
    const cS = tint(palette.sole);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
      last = now;

      if (spinV > 0.001) {
        off.copy(camera.position).sub(controls.target).applyAxisAngle(Y, spinV * dt);
        camera.position.copy(controls.target).add(off);
        spinV *= 0.94;
      }

      const p = palRef.current;
      cU.lerp(tint(p.upper), 0.09);
      cA.lerp(tint(p.accent), 0.09);
      cM.lerp(tint(p.upper2), 0.09);
      cS.lerp(tint(p.sole), 0.09);
      upperMat.color.copy(cU);
      upperMat.sheenColor.copy(cA);
      midMat.color.copy(cM);
      soleMat.color.copy(cS);
      // DEBUG: expose live material colours (read via evaluate; no console spam)
      (window as unknown as Record<string, unknown>).__shoe = {
        upper: `#${upperMat.color.getHexString()}`,
        accent: `#${upperMat.sheenColor.getHexString()}`,
        mid: `#${midMat.color.getHexString()}`,
        sole: `#${soleMat.color.getHexString()}`,
        palette: { ...palRef.current },
      };

      // The contact card is a straight top-down quad: fade it as the camera drops
      // and squash it slightly, so a 30° view does not read it as a disc.
      const polar = controls.getPolarAngle();
      const k = THREE.MathUtils.clamp((Math.PI / 2 - polar) / 0.62, 0, 1);
      (contact.material as THREE.MeshBasicMaterial).opacity = 0.55 + 0.45 * k;
      contact.scale.set(contactBase.x, contactBase.y * (1 - 0.22 * k), 1);

      controls.update();
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    apiRef.current = {
      reset: () => {
        camera.position.copy(home);
        controls.update();
      },
      zoom: (dir) => {
        off.copy(camera.position).sub(controls.target);
        const d = THREE.MathUtils.clamp(
          off.length() * (dir > 0 ? 0.82 : 1.22),
          controls.minDistance,
          controls.maxDistance,
        );
        camera.position.copy(controls.target).add(off.setLength(d));
        controls.update();
      },
      spin: () => {
        spinV = 2.4;
      },
      toggle: () => {
        autoRotateWanted = !autoRotateWanted;
        controls.autoRotate = autoRotateWanted;
        setAuto(autoRotateWanted);
      },
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(idleTimer);
      ro.disconnect();
      controls.removeEventListener("start", onStart);
      controls.removeEventListener("end", onEnd);
      controls.dispose();
      if (model) {
        model.traverse((o) => {
          if (o instanceof THREE.Mesh) o.geometry.dispose();
        });
        scene.remove(model);
      }
      const tex = new Set<THREE.Texture>();
      mats.forEach((m) => {
        [m.map, m.normalMap, m.roughnessMap, m.metalnessMap].forEach((t) => {
          if (t) tex.add(t);
        });
        m.dispose();
      });
      tex.forEach((t) => t.dispose());
      pool.geometry.dispose();
      (pool.material as THREE.MeshBasicMaterial).map?.dispose();
      (pool.material as THREE.Material).dispose();
      contact.geometry.dispose();
      (contact.material as THREE.MeshBasicMaterial).map?.dispose();
      (contact.material as THREE.Material).dispose();
      ground.geometry.dispose();
      (ground.material as THREE.Material).dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    palRef.current = palette;
  }, [palette]);

  useEffect(() => {
    if (spinToken > 0) apiRef.current?.spin();
  }, [spinToken]);

  const full = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.();
  }, []);

  const tool =
    "grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white/80 text-[#1d1d1f] backdrop-blur transition-colors hover:bg-white sm:h-9 sm:w-9";

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div ref={hostRef} className="absolute inset-0" />

      {status === "loading" && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="h-[3px] w-40 overflow-hidden rounded-full bg-black/10">
            <div
              className="h-full rounded-full bg-[#0071e3] transition-[width] duration-300"
              style={{ width: `${Math.max(8, progress)}%` }}
            />
          </div>
          <p className="text-[12px] text-[#6e6e73]">Menyiapkan model 3D - {progress}%</p>
        </div>
      )}

      {status === "error" && (
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <p className="max-w-[280px] text-[13px] text-[#6e6e73]">
            Model 3D tidak termuat di perangkat ini. Foto produk tetap ada di bagian koleksi.
          </p>
        </div>
      )}

      <div className="absolute right-2 top-2 flex gap-1.5 sm:right-3 sm:top-3 sm:gap-2">
        <button
          type="button"
          onClick={() => apiRef.current?.zoom(1)}
          aria-label="Perbesar model"
          className={`${tool} text-[18px] leading-none sm:text-[15px]`}
        >
          +
        </button>
        <button
          type="button"
          onClick={() => apiRef.current?.zoom(-1)}
          aria-label="Perkecil model"
          className={`${tool} text-[18px] leading-none sm:text-[15px]`}
        >
          -
        </button>
        <button
          type="button"
          onClick={() => apiRef.current?.toggle()}
          aria-pressed={auto}
          aria-label={auto ? "Hentikan putaran otomatis" : "Mulai putaran otomatis"}
          className={
            auto
              ? "grid h-11 w-11 place-items-center rounded-full border border-[#0071e3]/30 bg-[#0071e3]/10 text-[11px] text-[#0071e3] backdrop-blur transition-colors sm:h-9 sm:w-9"
              : `${tool} text-[11px]`
          }
        >
          <span aria-hidden="true">{auto ? "II" : ">"}</span>
        </button>
        <button
          type="button"
          onClick={full}
          aria-label="Buka model layar penuh"
          className={`${tool} text-[13px]`}
        >
          <span aria-hidden="true">[ ]</span>
        </button>
      </div>

      <p className="pointer-events-none absolute bottom-1 left-2 text-[11px] leading-tight text-[#6e6e73] sm:bottom-2 sm:left-3">
        Drag untuk memutar - scroll untuk zoom
        {detail ? ` - ${detail.size} - ${detail.tris.toLocaleString("id-ID")} tri` : ""}
      </p>
    </div>
  );
}
