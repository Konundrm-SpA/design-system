// Generates the Konundrm logo set (SVG + PNG) from code.
// The gear is parametric geometry; letters are converted to outlines with
// opentype.js so the SVGs do not depend on installed fonts.
//
// Usage: node scripts/build-logos.mjs [outDir] [wordmarkFont]
//   wordmarkFont: "open-sans" (default) | "montserrat"
import fs from 'node:fs';
import path from 'node:path';
import opentype from 'opentype.js';
import sharp from 'sharp';

const OUT = process.argv[2] ?? 'public/brand/logos';
const FAMILY = process.argv[3] ?? 'open-sans';

const COLORS = {
  amber: '#F6AA3A',
  amberEdge: '#7A4B12',
  ink: '#0B0F19',
  white: '#FFFFFF',
};

const fontFile = (family, weight) =>
  `node_modules/@fontsource/${family}/files/${family}-latin-${weight}-normal.woff`;
const load = (f) => opentype.parse(fs.readFileSync(f).buffer.slice(0));
const bold = load(fontFile(FAMILY, 800));
const regular = load(fontFile(FAMILY, 400));

const r = (n) => Math.round(n * 100) / 100;

// opentype.js can leave the last contour of a glyph open (no "Z"). Fill closes it
// implicitly but stroke does not, which drops the outline on that edge (e.g. the K arm).
const closed = (d) => d.replace(/([^Z\s])\s*(?=M)/g, '$1Z').replace(/([^Z\s])\s*$/, '$1Z');

// ---------- Gear ----------
function gearPath(cx, cy, R, { teeth = 12, root = 0.76, hole = 0.41, tipHalf = 6.5, rootHalf = 12 } = {}) {
  const pt = (rad, deg) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return `${r(cx + rad * Math.cos(a))} ${r(cy + rad * Math.sin(a))}`;
  };
  const Rr = R * root;
  const step = 360 / teeth;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    d += `${i === 0 ? 'M' : 'L'}${pt(Rr, a - rootHalf)} `;
    d += `L${pt(R, a - tipHalf)} `;
    d += `A${r(R)} ${r(R)} 0 0 1 ${pt(R, a + tipHalf)} `;
    d += `L${pt(Rr, a + rootHalf)} `;
    d += `A${r(Rr)} ${r(Rr)} 0 0 1 ${pt(Rr, a + step - rootHalf)} `;
  }
  d += 'Z ';
  const h = R * hole;
  d += `M${r(cx - h)} ${r(cy)} A${r(h)} ${r(h)} 0 1 0 ${r(cx + h)} ${r(cy)} A${r(h)} ${r(h)} 0 1 0 ${r(cx - h)} ${r(cy)} Z`;
  return d;
}

// ---------- Text helpers ----------
function textPath(font, text, x, y, size) {
  const p = font.getPath(text, x, y, size);
  return { d: closed(p.toPathData(2)), box: p.getBoundingBox(), adv: font.getAdvanceWidth(text, size) };
}

// ---------- Horizontal logo (K + gear + nundrm [+ Solvers]) ----------
function horizontal({ text, gear, edge, tagline = true }) {
  const F = 200;
  const cap = (bold.tables.os2.sCapHeight / bold.unitsPerEm) * F;
  const xh = (bold.tables.os2.sxHeight / bold.unitsPerEm) * F;
  const B = 0;
  const R = cap * 0.63;

  const K = textPath(bold, 'K', 0, B, F);
  const cx = K.box.x2 + R * 0.42;
  const cy = B - xh / 2;
  const rest = textPath(bold, 'nundrm', 0, B, F);
  const restX = cx + R * 0.92 - rest.box.x1;
  const restBox = { x1: rest.box.x1 + restX, x2: rest.box.x2 + restX };
  const restD = closed(bold.getPath('nundrm', restX, B, F).toPathData(2));

  let tag = null;
  const tagSize = F * 0.34;
  if (tagline) {
    const w = regular.getAdvanceWidth('Solvers', tagSize);
    const tp = regular.getPath('Solvers', 0, 0, tagSize).getBoundingBox();
    const tx = restBox.x2 - tp.x2;
    const ty = B + tagSize * 0.95;
    tag = { d: closed(regular.getPath('Solvers', tx, ty, tagSize).toPathData(2)), y2: ty + tp.y2, w };
  }

  const x1 = Math.min(K.box.x1, cx - R);
  const x2 = Math.max(restBox.x2, cx + R);
  const y1 = Math.min(K.box.y1, cy - R);
  const y2 = Math.max(cy + R, tag ? tag.y2 : 0);
  const vb = [x1, y1, x2 - x1, y2 - y1].map(r);

  const sw = r(R * 0.022);
  const gearEl = `<path d="${gearPath(cx, cy, R)}" fill="${gear}" fill-rule="evenodd"${edge ? ` stroke="${edge}" stroke-width="${sw}" stroke-linejoin="round"` : ''}/>`;
  return svg(vb, `${gearEl}
  <path d="${K.d}" fill="${text}"/>
  <path d="${restD}" fill="${text}"/>${tag ? `\n  <path d="${tag.d}" fill="${text}"/>` : ''}`);
}

// ---------- Isotipo (gear + K) ----------
function isotipo({ gear, edge, kFill, kStroke, mono = false }) {
  const R = 100;
  const cx = 0, cy = 0;
  const size = R * 1.4;
  const kp = bold.getPath('K', 0, 0, size).getBoundingBox();
  const kx = cx - (kp.x1 + kp.x2) / 2;
  const ky = cy - (kp.y1 + kp.y2) / 2;
  const kd = closed(bold.getPath('K', kx, ky, size).toPathData(2));
  const pad = 2;
  const vb = [-R - pad, -R - pad, 2 * R + 2 * pad, 2 * R + 2 * pad];
  const g = gearPath(cx, cy, R);
  if (mono) {
    // Gear knocked out around the K so it reads in a single color.
    return svg(vb, `<defs><mask id="k"><rect x="-200" y="-200" width="400" height="400" fill="#fff"/><path d="${kd}" fill="#000" stroke="#000" stroke-width="16" stroke-linejoin="round"/></mask></defs>
  <path d="${g}" fill="${gear}" fill-rule="evenodd" mask="url(#k)"/>
  <path d="${kd}" fill="${gear}"/>`);
  }
  return svg(vb, `<path d="${g}" fill="${gear}" fill-rule="evenodd"${edge ? ` stroke="${edge}" stroke-width="2.2" stroke-linejoin="round"` : ''}/>
  <path d="${kd}" fill="${kFill}" stroke="${kStroke}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"/>`);
}

function svg(vb, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" role="img" aria-label="Konundrm">
  <title>Konundrm</title>
  ${body}
</svg>
`;
}

// ---------- Variants ----------
const C = COLORS;
const variants = {
  'konundrm-logo-color': horizontal({ text: C.ink, gear: C.amber, edge: C.amberEdge }),
  'konundrm-logo-color-negativo': horizontal({ text: C.white, gear: C.amber, edge: null }),
  'konundrm-logo-negro': horizontal({ text: C.ink, gear: C.ink, edge: null }),
  'konundrm-logo-blanco': horizontal({ text: C.white, gear: C.white, edge: null }),
  'konundrm-logo-sin-bajada-color': horizontal({ text: C.ink, gear: C.amber, edge: C.amberEdge, tagline: false }),
  'konundrm-logo-sin-bajada-negativo': horizontal({ text: C.white, gear: C.amber, edge: null, tagline: false }),
  'konundrm-isotipo-color': isotipo({ gear: C.amber, edge: C.amberEdge, kFill: C.white, kStroke: C.ink }),
  'konundrm-isotipo-negativo': isotipo({ gear: C.amber, edge: null, kFill: C.white, kStroke: C.ink }),
  'konundrm-isotipo-negro': isotipo({ gear: C.ink, mono: true }),
  'konundrm-isotipo-blanco': isotipo({ gear: C.white, mono: true }),
};

const pngWidths = { logo: [512, 1024, 2048], isotipo: [64, 180, 512, 1024] };

fs.mkdirSync(path.join(OUT, 'svg'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'png'), { recursive: true });
for (const [name, content] of Object.entries(variants)) {
  fs.writeFileSync(path.join(OUT, 'svg', `${name}.svg`), content);
  const widths = name.includes('isotipo') ? pngWidths.isotipo : pngWidths.logo;
  for (const w of widths) {
    await sharp(Buffer.from(content), { density: 600 })
      .resize({ width: w })
      .png()
      .toFile(path.join(OUT, 'png', `${name}-${w}.png`));
  }
}
console.log(`Generated ${Object.keys(variants).length} variants with ${FAMILY} in ${OUT}`);

// ---------- Site assets + downloadable kit ----------
if (OUT === 'public/brand/logos') {
  fs.copyFileSync(path.join(OUT, 'svg', 'konundrm-isotipo-color.svg'), 'public/favicon.svg');
  fs.copyFileSync(path.join(OUT, 'svg', 'konundrm-isotipo-color.svg'), 'src/assets/hero-gear.svg');
  await sharp(Buffer.from(variants['konundrm-isotipo-color']), { density: 600 })
    .resize(180, 180, { fit: 'contain', background: '#FFFFFF' })
    .png()
    .toFile('public/apple-touch-icon.png');
  fs.mkdirSync('src/assets', { recursive: true });
  fs.copyFileSync(path.join(OUT, 'svg', 'konundrm-logo-sin-bajada-color.svg'), 'src/assets/logo-light.svg');
  fs.copyFileSync(path.join(OUT, 'svg', 'konundrm-logo-sin-bajada-negativo.svg'), 'src/assets/logo-dark.svg');

  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  for (const kind of ['svg', 'png']) {
    for (const f of fs.readdirSync(path.join(OUT, kind))) {
      zip.file(`konundrm-logos/${kind}/${f}`, fs.readFileSync(path.join(OUT, kind, f)));
    }
  }
  zip.file(
    'konundrm-logos/LEEME.txt',
    'Kit de logos Konundrm. Guía de uso: https://design.konundrm.cl/marca/logo/\n' +
      '- color: fondos claros. negativo: fondos oscuros. negro/blanco: impresión a una tinta.\n' +
      '- Respeta el área de resguardo (alto de la "n") y el tamaño mínimo (96 px / 25 mm de ancho).\n',
  );
  fs.mkdirSync('public/downloads', { recursive: true });
  fs.writeFileSync('public/downloads/konundrm-logos.zip', await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  console.log('Wrote favicon, header logos and public/downloads/konundrm-logos.zip');
}
