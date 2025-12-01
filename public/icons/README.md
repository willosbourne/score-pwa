# PWA Icons

This directory should contain the following icon files:

- `icon-192.png` - 192x192px app icon
- `icon-512.png` - 512x512px app icon
- `icon-maskable-192.png` - 192x192px maskable icon (with safe zone)
- `icon-maskable-512.png` - 512x512px maskable icon (with safe zone)

## Generating Icons

You can generate these icons using online tools:

1. **PWA Asset Generator**: https://www.pwabuilder.com/imageGenerator
2. **Favicon Generator**: https://favicon.io/
3. **RealFaviconGenerator**: https://realfavicongenerator.net/

Or use command-line tools like ImageMagick:

```bash
# Example: convert a source image to required sizes
convert source.png -resize 192x192 icon-192.png
convert source.png -resize 512x512 icon-512.png
```

## Design Recommendations

- Use a simple, bold design that works at small sizes
- For maskable icons, keep important content within the safe zone (80% of the icon area)
- Use a solid background color or transparent background
- Consider using a trophy, scoreboard, or number-related icon
