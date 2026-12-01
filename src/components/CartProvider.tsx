'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Product } from '@/lib/data';

export interface CartLine {
  id: string;
  name: string;
  brand: string;
  price: number;
  size: number;
  image: string;
  qty: number;
}

interface CartCtx {
  lines: CartLine[];
  count: number;
  total: number;
  add: (p: Product) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  checkoutFor: CartLine[] | null;
  startCheckout: (lines?: CartLine[]) => void;
  endCheckout: () => void;
  quickView: Product | null;
  setQuickView: (p: Product | null) => void;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checkoutFor, setCheckoutFor] = useState<CartLine[] | null>(null);
  const [quickView, setQuickView] = useState<Product | null>(null);

  const add = useCallback((p: Product) => {
    setLines((prev) => {
      if (prev.some((l) => l.id === p.id)) return prev;
      return [
        ...prev,
        { id: p.id, name: p.name, brand: p.brand, price: p.price, size: p.size, image: p.image, qty: 1 },
      ];
    });
    setDrawerOpen(true);
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      prev.map((l) => (l.id === id ? { ...l, qty: Math.max(1, Math.min(3, qty)) } : l)),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const startCheckout = useCallback((custom?: CartLine[]) => {
    const target = custom ?? lines;
    if (!target.length) return;
    setCheckoutFor(target);
    setDrawerOpen(false);
  }, [lines]);

  const endCheckout = useCallback(() => setCheckoutFor(null), []);

  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);

  const value = useMemo<CartCtx>(
    () => ({
      lines,
      count,
      total,
      add,
      remove,
      setQty,
      clear,
      drawerOpen,
      setDrawerOpen,
      checkoutFor,
      startCheckout,
      endCheckout,
      quickView,
      setQuickView,
    }),
    [lines, count, total, add, remove, setQty, clear, drawerOpen, checkoutFor, startCheckout, endCheckout, quickView],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart harus dipakai di dalam CartProvider');
  return c;
}
