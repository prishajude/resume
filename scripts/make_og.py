"""Generate social-preview images (1200x630) and PNG favicons.
Run:  python3 scripts/make_og.py   (needs Pillow; uses macOS system fonts)
Re-run after adding a project: it reads title/thumbnail from each project's index.md.
"""
import os, re, glob
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAPER, INK, INK2, ACCENT, PLATE = (247, 244, 238), (27, 35, 48), (75, 83, 99), (154, 71, 35), (20, 26, 36)
SERIF = '/System/Library/Fonts/NewYork.ttf'
MONO = '/System/Library/Fonts/SFNSMono.ttf'

def font(path, size):
    try: return ImageFont.truetype(path, size)
    except OSError: return ImageFont.load_default()

def wrap(draw, text, f, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=f) <= width: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur)
    return lines

def card(out, label, title, visual=None):
    im = Image.new('RGB', (1200, 630), PAPER); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1200, 8], fill=ACCENT)
    d.text((64, 64), label.upper(), font=font(MONO, 22), fill=ACCENT)
    tw = 560 if visual else 1060
    f = font(SERIF, 54); y = 120
    for line in wrap(d, title, f, tw)[:5]:
        d.text((64, y), line, font=f, fill=INK); y += 66
    d.text((64, 560), 'Prisha Jude · prishajude.github.io/resume', font=font(MONO, 22), fill=INK2)
    if visual and os.path.exists(visual):
        v = Image.open(visual).convert('RGB'); v.thumbnail((500, 470))
        box = Image.new('RGB', (520, 490), PLATE); box.paste(v, ((520 - v.width) // 2, (490 - v.height) // 2))
        im.paste(box, (648, 70))
    im.save(out, optimize=True)

def field(md, key):
    m = re.search(rf'^{key}:\s*(.+)$', md, re.M)
    return m.group(1).strip().strip('"\'') if m else None

proj = os.path.join(ROOT, 'src/content/projects')
card(os.path.join(ROOT, 'public/og/home.png'), 'VLSI Design & Technology · VIT Chennai',
     'Prisha Jude: digital design, verification and VLSI',
     os.path.join(proj, 'cmos-full-adder-design/adder8b_4op_csa_virtuoso_schematic.png'))
for md_path in glob.glob(os.path.join(proj, '*/index.md')):
    slug = os.path.basename(os.path.dirname(md_path)); md = open(md_path).read()
    thumb = field(md, 'thumbnail')
    vis = os.path.normpath(os.path.join(os.path.dirname(md_path), thumb)) if thumb else None
    if vis and vis.endswith('.svg'):  # Pillow can't read SVG: use a raster copy in scripts/og-src/<slug>.png
        vis = os.path.join(ROOT, 'scripts/og-src', slug + '.png')
    card(os.path.join(ROOT, f'public/og/{slug}.png'), 'Project case study', field(md, 'title'), vis)

# PNG favicons matching favicon.svg
for size, name in [(32, 'favicon-32.png'), (180, 'apple-touch-icon.png')]:
    s = size / 32; im = Image.new('RGB', (size, size), PAPER); d = ImageDraw.Draw(im)
    d.arc([3 * s, 3 * s, 29 * s, 29 * s], start=-40, end=300, fill=INK, width=max(1, round(2.4 * s)))
    d.rectangle([11.5 * s, 11.5 * s, 20.5 * s, 20.5 * s], fill=ACCENT)
    im.save(os.path.join(ROOT, 'public', name))
print('og images and favicons written')
