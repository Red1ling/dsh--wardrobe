# -*- coding: utf-8 -*-
"""Make one JPEG preview for the wardrobe (requires Pillow). Used by Host when an item is added/edited."""
import argparse
import os
import sys
from PIL import Image, ImageOps

sys.stdout.reconfigure(encoding="utf-8")
sys.stderr.reconfigure(encoding="utf-8")

ap = argparse.ArgumentParser()
ap.add_argument("--src", required=True)
ap.add_argument("--dst", required=True)
ap.add_argument("--max", type=int, default=480)
ap.add_argument("--quality", type=int, default=82)
a = ap.parse_args()

os.makedirs(os.path.dirname(os.path.abspath(a.dst)), exist_ok=True)
tmp = a.dst + ".tmp.jpg"
with Image.open(a.src) as im:
    im = ImageOps.exif_transpose(im)
    if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, (245, 242, 238))
        bg.paste(im, mask=im.split()[-1])
        im = bg
    else:
        im = im.convert("RGB")
    im.thumbnail((a.max, a.max), Image.LANCZOS)
    im.save(tmp, "JPEG", quality=a.quality, optimize=True, progressive=True)
os.replace(tmp, a.dst)
