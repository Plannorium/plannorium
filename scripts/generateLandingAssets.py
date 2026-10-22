"""Generate company web icons, share card and BIMI from the approved geometry."""
from pathlib import Path
import math
from PIL import Image, ImageDraw, ImageFont
from generatePlannoriumIcons import tile
ROOT = Path(__file__).resolve().parent.parent
public = ROOT / 'public'
for size, target in [(512, 'app/icon.png'), (180, 'app/apple-icon.png'), (192, 'public/icon-192.png'), (512, 'public/icon-maskable-512.png')]:
    tile(size).save(ROOT / target)
tile(256).convert("RGBA").save(ROOT / 'app/favicon.ico', sizes=[(16,16),(32,32),(48,48),(64,64),(256,256)])
# SVG Tiny PS has no clipping paths: the bowl bar is its visible intersection.
# Intersection of the bowl circle and the left rounded corners of its bar.
distance = math.hypot(16, -28)
a = (32**2 - 4**2 + distance**2) / (2 * distance)
h = math.sqrt(32**2 - a**2)
x = 38 + a * 16 / distance - h * 28 / distance
y = 32 - a * 28 / distance - h * 16 / distance
bowl = f"M50 4 A4 4 0 0 1 {x} {y} A32 32 0 0 1 {x} {64-y} A4 4 0 0 1 50 60 Z"
(public / 'bimi-logo.svg').write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" version="1.2" baseProfile="tiny-ps" width="512" height="512" viewBox="0 0 512 512"><title>Plannorium</title><rect width="512" height="512" fill="#0B0B0C"/><g transform="translate(162.816 122.88) scale(2.6624)"><rect width="21" height="100" rx="4" fill="#E9E5DC"/><rect x="26" width="19" height="64" rx="4" fill="#10B981"/><path d="{bowl}" fill="#E9E5DC"/></g></svg>''')
# Keep the historical alternate email-logo URL on the same identity.
(public / 'bimi.svg').write_text((public / 'bimi-logo.svg').read_text())
# Use the same raster geometry on the share card; the mark replaces the P.
image=Image.new('RGB',(1200,630),'#0B0B0C')
font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',104)
d=ImageDraw.Draw(image)
cap=76; mark=tile(512).crop((162,122,350,390)).resize((54,77),Image.Resampling.LANCZOS)
text='lannorium'; width=d.textlength(text,font=font); x=int((1200-width-60)/2)
image.paste(mark,(x,253)); d.text((x+60,232),text,font=font,fill='#E9E5DC')
tag='Make complex work feel simple.'; tag_font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',30)
d.text((int((1200-d.textlength(tag,font=tag_font))/2),392),tag,font=tag_font,fill='#10B981')
image.save(public/'plannorium-og.png')
