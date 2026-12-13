/**
 * Author Metadata — field specification sheet
 * Builds a single-page, print-ready A4 landscape PDF.
 *
 *   node build.js
 */
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const OUT_DIR = __dirname;
const OUT_PDF = path.join(OUT_DIR, 'author-metadata-spec.pdf');

const FONT_DIR = path.join(OUT_DIR, 'node_modules/@expo-google-fonts');
const FONTS = {
  regular: path.join(FONT_DIR, 'inter/400Regular/Inter_400Regular.ttf'),
  medium: path.join(FONT_DIR, 'inter/500Medium/Inter_500Medium.ttf'),
  semibold: path.join(FONT_DIR, 'inter/600SemiBold/Inter_600SemiBold.ttf'),
  bold: path.join(FONT_DIR, 'inter/700Bold/Inter_700Bold.ttf'),
  mono: path.join(FONT_DIR, 'ibm-plex-mono/500Medium/IBMPlexMono_500Medium.ttf'),
  monoBold: path.join(FONT_DIR, 'ibm-plex-mono/600SemiBold/IBMPlexMono_600SemiBold.ttf'),
};

const C = {
  ink: '#0F172A',
  body: '#334155',
  muted: '#64748B',
  faint: '#94A3B8',
  hair: '#E7EBF0',
  hairStrong: '#CBD5E1',
  paper: '#FFFFFF',
  navy: '#12304F',
  headerTint: '#F5F8FA',
  zebra: '#FAFCFD',
  teal: '#0F766E',
  boxOff: '#AFBAC9',
  cellRule: '#DDE3EA',
};

const PAGE = { w: 841.89, h: 595.28 };
const M = 44;

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

const SOURCES = ['PDF', 'HTML', 'Scraper', 'API'];
const PLACES = ['1', '2', 'Middle', 'Back'];

const CHECK_ALL = { PDF: true, HTML: true, Scraper: true, API: true };

const FIELDS = [
  {
    key: 'S',
    name: 'Surname',
    alias: 'Key name',
    verify: { ...CHECK_ALL },
    place: { 1: false, 2: false, Middle: false, Back: false },
    definition:
      'The author\u2019s family name, including all parts of a compound surname. In \u201CFrancisco Guinea\u201D, select \u201CGuinea\u201D.',
  },
  {
    key: 'G',
    name: 'Given name',
    alias: 'Forename',
    verify: { ...CHECK_ALL },
    place: { 1: false, 2: false, Middle: false, Back: false },
    definition:
      'The author\u2019s given names. In \u201CFrancisco Guinea\u201D, select \u201CFrancisco\u201D.',
  },
  {
    key: 'F',
    name: 'Suffix',
    alias: null,
    verify: { ...CHECK_ALL },
    place: { 1: false, 2: false, Middle: false, Back: false },
    definition:
      'A name ending that distinguishes generations, such as Jr., Sr., or III.',
  },
  {
    key: 'K',
    name: 'Nickname',
    alias: null,
    verify: { ...CHECK_ALL },
    place: { 1: false, 2: false, Middle: false, Back: false },
    definition:
      'A nickname or another name the author explicitly uses, such as \u201CBob\u201D in Robert \u201CBob\u201D Smith.',
  },
  {
    key: 'D',
    name: 'Degree',
    alias: null,
    verify: { ...CHECK_ALL },
    place: { 1: false, 2: false, Middle: false, Back: false },
    definition:
      'A qualification or title attached to a name, such as PhD, MD, Dr., or Prof.',
  },
  {
    key: 'I',
    name: 'Initial',
    alias: null,
    verify: { ...CHECK_ALL },
    place: { 1: false, 2: false, Middle: false, Back: false },
    definition:
      'A letter standing for a given name, such as \u201CA.\u201D in A. Gupta.',
  },
];

/* ------------------------------------------------------------------ */
/* Geometry                                                           */
/* ------------------------------------------------------------------ */

const CONTENT_W = PAGE.w - M * 2;

const COL = {
  field: 138,
  key: 42,
  verify: 43 * SOURCES.length,
  place: 34 * PLACES.length,
};
COL.definition = CONTENT_W - COL.field - COL.key - COL.verify - COL.place;

const X = {
  field: M,
  key: M + COL.field,
  verify: M + COL.field + COL.key,
  place: M + COL.field + COL.key + COL.verify,
  definition: M + COL.field + COL.key + COL.verify + COL.place,
  right: M + CONTENT_W,
};

const BAND = { y: 108, h: 24 };
const HEAD = { y: 148, h: 40 };
const ROW_H = 52;
const TABLE_BOTTOM = HEAD.y + HEAD.h + ROW_H * FIELDS.length;
const LEGEND_Y = TABLE_BOTTOM + 25;
const FOOT_RULE = PAGE.h - 40;

/* ------------------------------------------------------------------ */
/* Document                                                           */
/* ------------------------------------------------------------------ */

const doc = new PDFDocument({
  size: [PAGE.w, PAGE.h],
  margins: { top: 0, right: 0, bottom: 0, left: 0 },
  autoFirstPage: true,
  info: {
    Title: 'Author Metadata — Field Specification',
    Author: 'Author Metadata Specification',
    Subject:
      'Definitions, verification sources and page placement for author name attributes',
    Keywords: 'author metadata, data dictionary, specification',
    Creator: 'author-metadata-spec / build.js',
  },
});

doc.pipe(fs.createWriteStream(OUT_PDF));

const F = {
  reg: 'Inter',
  med: 'Inter-Medium',
  semi: 'Inter-SemiBold',
  bold: 'Inter-Bold',
  mono: 'PlexMono',
  monoBold: 'PlexMono-SemiBold',
};
doc.registerFont(F.reg, FONTS.regular);
doc.registerFont(F.med, FONTS.medium);
doc.registerFont(F.semi, FONTS.semibold);
doc.registerFont(F.bold, FONTS.bold);
doc.registerFont(F.mono, FONTS.mono);
doc.registerFont(F.monoBold, FONTS.monoBold);

/* ------------------------------------------------------------------ */
/* Primitives                                                         */
/* ------------------------------------------------------------------ */

function use(font, size, color) {
  doc.font(font).fontSize(size).fillColor(color);
  return doc;
}

/** Text whose baseline sits at y. */
function text(str, x, y, o = {}) {
  const {
    font = F.reg,
    size = 9,
    color = C.body,
    spacing = 0,
    width = CONTENT_W,
    align = 'left',
    opacity = 1,
  } = o;
  doc.save();
  doc.opacity(opacity);
  use(font, size, color);
  doc.text(str, x, y, {
    baseline: 'alphabetic',
    characterSpacing: spacing,
    width,
    align,
    lineBreak: false,
  });
  doc.restore();
}

function width(str, font = F.reg, size = 9, spacing = 0) {
  doc.font(font).fontSize(size);
  return doc.widthOfString(str, { characterSpacing: spacing });
}

function textCentered(str, cx, y, o = {}) {
  text(str, cx - width(str, o.font || F.reg, o.size || 9, o.spacing || 0) / 2, y, o);
}

function rule(x1, x2, y, color = C.hair, w = 0.6) {
  doc.save().moveTo(x1, y).lineTo(x2, y).lineWidth(w).strokeColor(color).stroke().restore();
}

function vrule(x, y1, y2, color = C.hair, w = 0.6) {
  doc.save().moveTo(x, y1).lineTo(x, y2).lineWidth(w).strokeColor(color).stroke().restore();
}

const BOX = 9;

function checkBox(cx, cy, checked) {
  const x = cx - BOX / 2;
  const y = cy - BOX / 2;
  doc.save();
  doc.lineCap('butt');
  if (checked) {
    doc.roundedRect(x, y, BOX, BOX, 1.6).fillColor(C.teal).fill();
    doc
      .moveTo(x + BOX * 0.25, y + BOX * 0.52)
      .lineTo(x + BOX * 0.43, y + BOX * 0.71)
      .lineTo(x + BOX * 0.77, y + BOX * 0.29)
      .lineWidth(1.2)
      .lineCap('round')
      .lineJoin('round')
      .strokeColor(C.paper)
      .stroke();
  } else {
    doc.roundedRect(x, y, BOX, BOX, 1.6).fillColor(C.paper).fill();
    doc.lineWidth(0.9).strokeColor(C.boxOff).stroke();
  }
  doc.restore();
}

/* ------------------------------------------------------------------ */
/* Masthead                                                           */
/* ------------------------------------------------------------------ */

// top rules
doc.rect(0, 0, PAGE.w, 3).fillColor(C.navy).fill();
doc.rect(0, 0, 118, 3).fillColor(C.teal).fill();

text('DATA SPECIFICATION', M, 46, {
  font: F.semi,
  size: 7.2,
  color: C.teal,
  spacing: 1.6,
});

text('Author Metadata', M, 76, { font: F.bold, size: 26, color: C.ink });

text(
  'A field reference for author name attributes: what each element means, which documents can verify it and where it is likely to appear.',
  M,
  91.5,
  { font: F.reg, size: 8.8, color: C.muted }
);

// right meta
const metaX = X.right - 210;
text('REVISION 1.0', metaX, 46, {
  font: F.semi,
  size: 7,
  color: C.muted,
  spacing: 1.2,
  width: 210,
  align: 'right',
});
text('December 2026', metaX, 62, {
  font: F.med,
  size: 8.4,
  color: C.ink,
  width: 210,
  align: 'right',
});
text('6 fields  \u00B7  4 verification sources  \u00B7  A4 landscape', metaX, 76, {
  font: F.reg,
  size: 7.2,
  color: C.faint,
  width: 210,
  align: 'right',
});

rule(M, X.right, 100, C.hairStrong, 0.7);

/* ------------------------------------------------------------------ */
/* Section band                                                       */
/* ------------------------------------------------------------------ */

doc.roundedRect(M, BAND.y, CONTENT_W, BAND.h, 3).fillColor(C.navy).fill();
text('AUTHOR SECTION', M + 14, BAND.y + 15.4, {
  font: F.semi,
  size: 7.1,
  color: '#FFFFFF',
  spacing: 1.5,
});
text('6 FIELD DEFINITIONS', X.right - 214, BAND.y + 15.4, {
  font: F.semi,
  size: 6.6,
  color: '#8FA6BC',
  spacing: 1.3,
  width: 200,
  align: 'right',
});

/* ------------------------------------------------------------------ */
/* Table header                                                       */
/* ------------------------------------------------------------------ */

doc.rect(M, HEAD.y, CONTENT_W, HEAD.h).fillColor(C.headerTint).fill();

const groupBase = HEAD.y + 15;
const subBase = HEAD.y + 31.5;

text('FIELD NAME', X.field + 13, groupBase, { font: F.semi, size: 6.8, color: C.muted, spacing: 1.3 });
textCentered('KEY', X.key + COL.key / 2, groupBase, {
  font: F.semi, size: 6.8, color: C.muted, spacing: 1.3,
});
text('VERIFICATION DOCS', X.verify + 11, groupBase, {
  font: F.semi, size: 6.8, color: C.muted, spacing: 1.3,
});
text('PAGE PLACEMENT', X.place + 11, groupBase, {
  font: F.semi, size: 6.8, color: C.muted, spacing: 1.3,
});
text('WHAT IT MEANS', X.definition + 13, groupBase, {
  font: F.semi, size: 6.8, color: C.muted, spacing: 1.3,
});

SOURCES.forEach((s, i) => {
  const cx = X.verify + (COL.verify / SOURCES.length) * (i + 0.5);
  textCentered(s, cx, subBase, { font: F.med, size: 7.4, color: C.ink });
});
PLACES.forEach((p, i) => {
  const cx = X.place + (COL.place / PLACES.length) * (i + 0.5);
  textCentered(p, cx, subBase, { font: F.med, size: 7.2, color: C.ink });
});

// header rules
rule(M, X.right, HEAD.y, C.hairStrong, 0.7);
rule(M, X.right, HEAD.y + HEAD.h, C.hairStrong, 0.8);
[COL.key, COL.verify, COL.place, COL.definition].forEach((c) => {
  const x = X.field + c;
  vrule(x, HEAD.y, HEAD.y + HEAD.h, C.hair, 0.6);
});
SOURCES.forEach((_, i) => {
  if (!i) return;
  vrule(X.verify + (COL.verify / SOURCES.length) * i, HEAD.y + 18, HEAD.y + HEAD.h, C.hair, 0.6);
});
PLACES.forEach((_, i) => {
  if (!i) return;
  vrule(X.place + (COL.place / PLACES.length) * i, HEAD.y + 18, HEAD.y + HEAD.h, C.hair, 0.6);
});

/* ------------------------------------------------------------------ */
/* Rows                                                               */
/* ------------------------------------------------------------------ */

const DEF_PAD = 13;
const DEF_W = COL.definition - DEF_PAD - 18;

let y = HEAD.y + HEAD.h;

FIELDS.forEach((f, i) => {
  const cy = y + ROW_H / 2;

  if (i % 2 === 0) doc.rect(M, y, CONTENT_W, ROW_H).fillColor(C.zebra).fill();

  // Field label
  if (f.alias) {
    text(f.alias.toUpperCase(), X.field + 13, cy - 2.5, {
      font: F.semi, size: 6.4, color: C.faint, spacing: 1.1,
    });
    text(f.name, X.field + 13, cy + 12, { font: F.semi, size: 9.6, color: C.ink });
  } else {
    text(f.name, X.field + 13, cy + 3.5, { font: F.semi, size: 9.6, color: C.ink });
  }

  // Key chip
  const cw = 21;
  const ch = 19;
  const cx0 = X.key + COL.key / 2 - cw / 2;
  const cy0 = cy - ch / 2;
  doc.save();
  doc.roundedRect(cx0, cy0, cw, ch, 3).fillColor(C.paper).fill();
  doc.lineWidth(0.7).strokeColor(C.hairStrong).stroke();
  doc.restore();
  textCentered(f.key, X.key + COL.key / 2 + 0.2, cy + 3.7, {
    font: F.monoBold, size: 10, color: C.navy,
  });

  SOURCES.forEach((s, j) => {
    checkBox(X.verify + (COL.verify / SOURCES.length) * (j + 0.5), cy, Boolean(f.verify[s]));
  });
  PLACES.forEach((p, j) => {
    checkBox(X.place + (COL.place / PLACES.length) * (j + 0.5), cy, Boolean(f.place[p]));
  });

  // Definition
  use(F.reg, 8.4, C.body);
  const lines = doc.heightOfString(f.definition, { width: DEF_W, lineGap: 2.4 });
  doc.text(f.definition, X.definition + DEF_PAD, cy - lines / 2 + 0.4, {
    width: DEF_W,
    lineGap: 2.4,
    align: 'left',
  });

  y += ROW_H;
  if (i < FIELDS.length - 1) rule(M, X.right, y, C.hair, 0.6);
});

rule(M, X.right, TABLE_BOTTOM, C.hairStrong, 0.85);

// column rules through the body
[COL.key, COL.verify, COL.place, COL.definition].forEach((c) => {
  vrule(X.field + c, HEAD.y + HEAD.h, TABLE_BOTTOM, C.cellRule, 0.65);
});
vrule(M, HEAD.y, TABLE_BOTTOM, C.hairStrong, 0.8);
vrule(X.right, HEAD.y, TABLE_BOTTOM, C.hairStrong, 0.8);

/* ------------------------------------------------------------------ */
/* Notes + legend                                                     */
/* ------------------------------------------------------------------ */

checkBox(M + BOX / 2, LEGEND_Y - 2.9, true);
text('Documented by this source', M + 15, LEGEND_Y, { font: F.reg, size: 7.4, color: C.muted });
checkBox(M + 150 + BOX / 2, LEGEND_Y - 2.9, false);
text('Not documented by this source', M + 165, LEGEND_Y, {
  font: F.reg, size: 7.4, color: C.muted,
});

const noteY = LEGEND_Y + 16;
checkBox(M + BOX / 2, noteY - 2.9, false);
text(
  'Page placement is empty in the source specification: complete it with the page where each name element is most likely to appear.',
  M + 15,
  noteY,
  { font: F.reg, size: 7.4, color: C.faint, width: CONTENT_W - 20 }
);

/* ------------------------------------------------------------------ */
/* Footer                                                             */
/* ------------------------------------------------------------------ */

rule(M, X.right, FOOT_RULE, C.hair, 0.6);
text('AUTHOR METADATA SPECIFICATION', M, FOOT_RULE + 12, {
  font: F.semi, size: 6.4, color: C.faint, spacing: 1.1,
});
text('Page 1 of 1', X.right - 100, FOOT_RULE + 12, {
  font: F.reg, size: 7, color: C.faint, width: 100, align: 'right',
});

doc.end();

doc.on('end', () => {
  console.log('Wrote', OUT_PDF);
});
