'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { OWNER, WA_NUMBER, WA_NUMBER_DISPLAY } from '@/lib/data';
import { Reveal } from './Reveal';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nama = String(fd.get('nama') ?? '').trim();
    const wa = String(fd.get('wa') ?? '').trim();
    const minat = String(fd.get('minat') ?? '').trim();
    const pesan = String(fd.get('pesan') ?? '').trim();

    const text = [
      'Halo AlexShoes, saya mau tanya.',
      '',
      `Nama: ${nama}`,
      `WhatsApp: ${wa}`,
      `Minat: ${minat || '-'}`,
      '',
      `Pesan: ${pesan}`,
      '',
      'Terima kasih.',
    ].join('\n');

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setSent(true);
    window.setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="kontak" className="relative scroll-mt-24 border-b border-black/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          {/* owner */}
          <div>
            <span className="eyebrow">Kontak & pemilik</span>
            <h2 className="display-xl mt-4 text-[clamp(2.2rem,5vw,3.9rem)] text-paper">
              Kenalan
              <br />
              <span className="text-steel">dulu.</span>
            </h2>

            <Reveal className="mt-8">
              <div className="flex items-start gap-5 border border-black/10 bg-graphite p-5">
                <div className="relative h-[140px] w-[112px] shrink-0 overflow-hidden border border-black/15 bg-coal">
                  <Image
                    src="/img/owner-avatar.jpg"
                    alt={`${OWNER.name} — ${OWNER.role} AlexShoes`}
                    fill
                    sizes="(max-width: 768px) 112px, 128px"
                    className="object-cover object-center"
                    priority={false}
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold tracking-tight text-paper">
                    {OWNER.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-blue/80">
                    {OWNER.role} · AlexShoes
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-steel">{OWNER.bio}</p>
                </div>
              </div>
            </Reveal>

            <dl className="mt-4 grid grid-cols-2 gap-px border border-black/10 bg-black/10">
              {[
                ['Kelas', OWNER.className],
                ['Domisili', 'Depok, Jawa Barat'],
                ['Lahir', OWNER.birth],
                [
                  'Usia',
                  `${
                    new Date().getFullYear() -
                    Number(OWNER.birthISO.slice(0, 4)) -
                    (new Date() < new Date(`${OWNER.birthISO.slice(0, 4)}-08-31`)
                      ? 1
                      : 0)
                  } tahun`,
                ],
              ].map(([k, v]) => (
                <div key={k} className="bg-graphite px-4 py-3.5">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper/30">
                    {k}
                  </dt>
                  <dd className="mt-1 text-[13px] text-paper">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`mailto:${OWNER.email}`}
                className="inline-flex items-center gap-2 border border-black/15 px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/75 transition-colors duration-150 hover:border-paper hover:text-paper"
              >
                {OWNER.email}
              </a>
              <a
                href={OWNER.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-black/15 px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/75 transition-colors duration-150 hover:border-paper hover:text-paper"
              >
                IG @{OWNER.instagram}
              </a>
            </div>
          </div>

          {/* form */}
          <div className="border border-black/10 bg-graphite p-6 md:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl font-semibold tracking-tight text-paper">
                Kirim pesan
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/30">
                → WhatsApp {WA_NUMBER_DISPLAY}
              </span>
            </div>

            <form onSubmit={onSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    Nama
                  </span>
                  <input
                    name="nama"
                    required
                    autoComplete="name"
                    placeholder="Nama kamu"
                    className="mt-2 w-full border-b border-black/20 bg-black/[0.03] px-2.5 pb-2.5 text-[14px] text-paper placeholder:text-steel focus:border-blue focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    WhatsApp
                  </span>
                  <input
                    name="wa"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="08xx xxxx xxxx"
                    className="mt-2 w-full border-b border-black/20 bg-black/[0.03] px-2.5 pb-2.5 text-[14px] text-paper placeholder:text-steel focus:border-blue focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  Minat
                </span>
                <select
                  name="minat"
                  defaultValue=""
                  className="mt-2 w-full border-b border-black/20 bg-black/[0.03] px-2.5 pb-2.5 text-[14px] text-paper focus:border-blue focus:outline-none [&>option]:bg-graphite"
                >
                  <option value="">Pilih model / brand</option>
                  <option value="Nike Air Max Plus TN">Nike Air Max Plus TN</option>
                  <option value="Nike Dunk / Air Max 90">Nike Dunk / Air Max 90</option>
                  <option value="adidas Samba / Gazelle / Ultraboost">adidas Samba / Gazelle</option>
                  <option value="New Balance 990 / 2002R / 530">New Balance 990 / 2002R</option>
                  <option value="Puma / Asics / Converse">Puma / Asics / Converse</option>
                  <option value="Belum tahu, mau lihat stok">Belum tahu, mau lihat stok</option>
                </select>
              </label>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  Pesan
                </span>
                <textarea
                  name="pesan"
                  required
                  rows={4}
                  placeholder="Ukuran berapa, butuh foto tambahan apa?"
                  className="mt-2 w-full resize-none border-b border-black/20 bg-black/[0.03] px-2.5 pb-2.5 text-[14px] leading-relaxed text-paper placeholder:text-steel focus:border-blue focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="btn btn-primary w-full px-6 py-3.5 text-[10px]"
              >
                {sent ? 'Terbuka di WhatsApp — cek tab baru' : 'Kirim lewat WhatsApp'}
              </button>
              <p className="text-center font-mono text-[9px] uppercase tracking-[0.14em] text-steel">
                Pesan akan dibuat otomatis di WhatsApp. Tidak ada data yang disimpan di situs.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
