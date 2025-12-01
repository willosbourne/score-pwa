# PWA Icons Required

The app is ready to run, but you need to generate PWA icons for a complete experience.

## Quick Solution

The easiest way to generate icons:

1. Visit https://www.pwabuilder.com/imageGenerator
2. Upload a 512x512 PNG image (create a simple one with text "S" or a trophy icon)
3. Download the generated icons
4. Place them in `public/icons/`:
   - icon-192.png
   - icon-512.png
   - icon-maskable-192.png
   - icon-maskable-512.png

## Alternative: Use Favicon.io

1. Go to https://favicon.io/favicon-generator/
2. Create a simple text-based icon with "S" or "Score"
3. Download and extract
4. Rename and copy the appropriate sizes to `public/icons/`

## For Now

The app will work without icons, but you'll see broken image placeholders when installing as a PWA. The icons only affect the home screen appearance and app installation experience.
