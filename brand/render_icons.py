"""Render the PNG app icons from the logo SVGs (needs: pip install playwright && playwright install chromium)."""
import asyncio, os, re
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
read = lambda p: open(os.path.join(ROOT, p)).read()
rounded, square = read("brand/attested-icon.svg"), read("brand/attested-icon-square.svg")
# Maskable icons need the art inside the central safe zone: shrink the mark onto a full-bleed tile.
maskable = re.sub(r'viewBox="0 0 64 64"', 'viewBox="-12 -12 88 88"', square).replace(
    '<rect class="t" width="64" height="64"/>', '<rect class="t" x="-12" y="-12" width="88" height="88"/>')

JOBS = [("public/apple-touch-icon.png", square, 180), ("public/icon-192.png", rounded, 192),
        ("public/icon-512.png", rounded, 512), ("public/icon-maskable-512.png", maskable, 512)]

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for out, svg, size in JOBS:
            pg = await b.new_page(viewport={"width": size, "height": size})
            await pg.set_content('<body style="margin:0">' + svg.replace("<svg ", f'<svg width="{size}" height="{size}" ', 1) + "</body>")
            await pg.screenshot(path=os.path.join(ROOT, out), omit_background=True)
        await b.close()

asyncio.run(main())
print("icons written")
