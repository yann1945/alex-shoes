import glob, re, os

files = glob.glob('src/**/*.tsx', recursive=True) + glob.glob('src/app/*.tsx')

subs = [
    ('border-white/', 'border-black/'),
    ('divide-white/', 'divide-black/'),
    ('ring-white/', 'ring-black/'),
    ('bg-white/[0.03]', 'bg-black/[0.03]'),
    ('bg-white/[0.05]', 'bg-black/[0.04]'),
    ('from-ink/70', 'from-black/55'),
    ('via-transparent', 'via-transparent'),
    ('to-ink', 'to-white'),
    ('from-ink/85', 'from-black/55'),
    ('bg-ink/80', 'bg-black/45'),
    ('bg-ink/70', 'bg-black/40'),
    ('bg-ink/75', 'bg-black/45'),
    ('bg-ink/90', 'bg-white/85'),
    ('bg-ink/60', 'bg-white/60'),
    ('text-paper/45', 'text-steel'),
    ('text-paper/40', 'text-steel'),
    ('text-paper/35', 'text-steel'),
    ('text-paper/55', 'text-steel'),
    ('text-paper/60', 'text-steel'),
    ('text-paper/70', 'text-paper/75'),
    ('text-paper/80', 'text-paper'),
    ('text-paper/85', 'text-paper'),
    ('text-paper/90', 'text-paper'),
]

changed = 0
for f in files:
    s = open(f, encoding='utf-8').read()
    o = s
    for a, b in subs:
        s = s.replace(a, b)
    if s != o:
        open(f, 'w', encoding='utf-8').write(s)
        changed += 1

print('files changed:', changed, 'of', len(files))
