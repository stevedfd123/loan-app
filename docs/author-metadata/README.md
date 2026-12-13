# Author metadata — field specification

One-page reference for the author name attributes: what each field means, which
document types can verify it, and where in a page it is most likely to appear.

## Outputs

| File | Use |
| --- | --- |
| `author-metadata-spec.pdf` | A4 landscape, vector text, print or embed |
| `author-metadata-spec.png` | 150 dpi raster, for docs, slides, chat |
| `author-metadata-spec@2x.png` | 300 dpi raster, for high-resolution printing |

## Edit the content

All wording, keys and tick states live in the `FIELDS`, `SOURCES` and `PLACES`
arrays at the top of `build.js`. Change those values — the table re-flows and
the geometry recalculates on the next build.

The `place` object on each field controls the "Page placement" ticks. They are
all `false` because the source specification left that column blank; set a page
to `true` to mark where that name element is most likely to appear.

## Rebuild

```bash
npm install
node build.js     # writes the PDF
node export.js    # writes the PNGs from the PDF
```

Requires Node 18+. Fonts (Inter, IBM Plex Mono) come from the
`@expo-google-fonts` packages so the PDF embeds real type rather than aliasing
system fonts, and the output looks the same on every machine.
