/**
 * Rasterise author-metadata-spec.pdf to PNG files (150 dpi and 300 dpi).
 *   node export.js
 */
const fs = require('fs');
const path = require('path');
const { createCanvas } = require('@napi-rs/canvas');

const PDF_PATH = path.join(__dirname, 'author-metadata-spec.pdf');

(async () => {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const doc = await pdfjs.getDocument({
    data: new Uint8Array(fs.readFileSync(PDF_PATH)),
    standardFontDataUrl: path.join(__dirname, 'node_modules/pdfjs-dist/standard_fonts/'),
  }).promise;

  const page = await doc.getPage(1);
  for (const [name, dpi] of [['author-metadata-spec.png', 150], ['author-metadata-spec@2x.png', 300]]) {
    const scale = dpi / 72;
    const viewport = page.getViewport({ scale });
    const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
    const out = path.join(__dirname, name);
    fs.writeFileSync(out, canvas.toBuffer('image/png'));
    console.log('Wrote', out, `${canvas.width}x${canvas.height}`);
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
