import io, sys

def sub(path, pairs):
    s = open(path, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s:
            print('MISS', path, '|', a[:70].replace('\n', ' '))
        s = s.replace(a, b)
    open(path, 'w', encoding='utf-8').write(s)

# page: smooth scroll + progress + page-in
sub('src/app/page.tsx', [
    ("import CheckoutModal from '@/components/CheckoutModal';",
     "import CheckoutModal from '@/components/CheckoutModal';\nimport SmoothScroll from '@/components/SmoothScroll';"),
    ('<div className="grain min-h-screen">\n      <Header />',
     '<div className="grain page-in min-h-screen">\n      <SmoothScroll />\n      <div id="scroll-progress" aria-hidden="true" />\n      <Header />'),
])

# HERO
sub('src/components/Hero.tsx', [
    ('className="group inline-flex items-center gap-3 bg-paper px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors duration-150 hover:bg-blue hover:text-white"',
     'className="btn btn-primary px-6 py-3.5 text-[11px]"'),
    ('<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">',
     '<svg className="btn-ico" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">'),
    ('className="inline-flex items-center gap-3 border border-white/20 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/80 transition-colors duration-150 hover:border-paper hover:text-paper"',
     'className="btn btn-ghost px-6 py-3.5 text-[11px]"'),
    ('<div className="relative order-1 lg:order-2 lg:mt-8">',
     '<div className="hero-media relative order-1 lg:order-2 lg:mt-8">'),
])

# PRODUCTS
sub('src/components/Products.tsx', [
    ('className="tilt-card group relative border border-white/10 bg-graphite"',
     'className="tilt-card lift group relative border border-white/10 bg-graphite"'),
    ('className="border border-white/15 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/70 transition-colors duration-150 hover:border-paper hover:text-paper"',
     'className="btn btn-ghost px-2.5 py-1.5 text-[10px] tracking-[0.12em]"'),
    ('className="bg-paper px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors duration-150 hover:bg-blue hover:text-white"',
     'className="btn btn-primary px-2.5 py-1.5 text-[10px] tracking-[0.12em]"'),
])

# CHECKOUT submit
sub('src/components/CheckoutModal.tsx', [
    ('className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-paper px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink transition-colors duration-150 hover:bg-blue hover:text-white"',
     'className="btn btn-primary mt-6 w-full px-6 py-3.5 text-[10px]"'),
])

# CONTACT submit
sub('src/components/Contact.tsx', [
    ('className="inline-flex w-full items-center justify-center gap-2 bg-paper px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink transition-colors duration-150 hover:bg-blue hover:text-white"',
     'className="btn btn-primary w-full px-6 py-3.5 text-[10px]"'),
])

# CART drawer
sub('src/components/CartDrawer.tsx', [
    ('className="mt-4 w-full bg-paper py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink transition-colors hover:bg-blue hover:text-white"',
     'className="btn btn-primary mt-4 w-full py-3.5 text-[10px]"'),
])

# LOCATION
sub('src/components/Location.tsx', [
    ('className="inline-flex items-center justify-center gap-2 bg-paper px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink transition-colors duration-150 hover:bg-blue hover:text-white"',
     'className="btn btn-primary px-5 py-3.5 text-[10px]"'),
    ('className="absolute bottom-3 left-3 inline-flex items-center gap-2 bg-ink/90 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper ring-1 ring-white/15 transition-colors duration-150 hover:bg-blue hover:text-white"',
     'className="btn btn-ghost absolute bottom-3 left-3 bg-ink/90 px-3.5 py-2 text-[10px] tracking-[0.18em]"'),
])

# QUICKVIEW
sub('src/components/QuickView.tsx', [
    ('className="flex-1 border border-white/20 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/80 transition-colors hover:border-paper hover:text-paper"',
     'className="btn btn-ghost flex-1 px-4 py-3 text-[10px] tracking-[0.16em]"'),
    ('className="flex-1 bg-paper px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-blue hover:text-white"',
     'className="btn btn-primary flex-1 px-4 py-3 text-[10px] tracking-[0.16em]"'),
])

# SUPPORT
sub('src/components/Support.tsx', [
    ('className="mt-8 inline-flex items-center gap-2 border border-white/20 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/80 transition-colors duration-150 hover:border-blue hover:text-paper"',
     'className="btn btn-ghost mt-8 px-5 py-3 text-[10px]"'),
])

# WHY
sub('src/components/Why.tsx', [
    ('className="inline-flex shrink-0 items-center gap-2 border border-white/20 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/80 transition-colors duration-150 hover:border-blue hover:text-paper"',
     'className="btn btn-ghost shrink-0 px-5 py-3 text-[10px]"'),
])

# HEADER
sub('src/components/Header.tsx', [
    ('className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/60 transition-colors duration-150 hover:text-paper"',
     'className="link-sweep font-mono text-[11px] uppercase tracking-[0.22em] text-paper/60 transition-colors duration-150 hover:text-paper"'),
    ('className="relative inline-flex items-center gap-2 border border-white/15 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors duration-150 hover:border-blue"',
     'className="btn btn-ghost relative px-3.5 py-2 text-[11px] tracking-[0.16em]"'),
    ('className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-blue px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white"',
     'className="btn btn-blue mt-4 w-full px-4 py-3 text-[11px]"'),
])

print('done')
