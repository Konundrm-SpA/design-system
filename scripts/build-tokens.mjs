// Builds token files from src/tokens/tokens.mjs:
//   src/styles/tokens.css                 (used by the docs site)
//   public/downloads/konundrm-tokens.css  (same, for projects)
//   public/downloads/konundrm-tokens.scss
//   public/downloads/konundrm-tokens.json
//   public/downloads/konundrm-tailwind.css (Tailwind v4 @theme)
import fs from 'node:fs';
import { palettes, semantic, fonts, typeScale, space, radius, shadow, motion, breakpoints, zIndex } from '../src/tokens/tokens.mjs';

const header = `/* Konundrm Design System — tokens. Generado por scripts/build-tokens.mjs. No editar a mano.
   https://design.konundrm.cl/recursos/tokens/ */`;

const vars = [];
for (const [name, pal] of Object.entries(palettes)) {
  for (const [step, hex] of Object.entries(pal.steps)) vars.push([`${name}-${step}`, hex]);
}
for (const [k, f] of Object.entries(fonts)) vars.push([`font-${k}`, f.family]);
for (const t of typeScale) {
  vars.push([`text-${t.token}-size`, `${t.size}rem`]);
  vars.push([`text-${t.token}-line`, String(t.line)]);
  vars.push([`text-${t.token}-weight`, String(t.weight)]);
  vars.push([`text-${t.token}-tracking`, t.tracking]);
}
for (const [k, v] of Object.entries(space)) vars.push([`space-${k}`, v]);
for (const [k, v] of Object.entries(radius)) vars.push([`radius-${k}`, v]);
for (const [k, v] of Object.entries(shadow)) vars.push([`shadow-${k}`, v]);
for (const [k, v] of Object.entries(motion)) vars.push([k, v]);
for (const [k, v] of Object.entries(zIndex)) vars.push([`z-${k}`, String(v)]);

const css = `${header}
:root {
${vars.map(([k, v]) => `  --kn-${k}: ${v};`).join('\n')}

  /* Semánticos (tema claro por defecto) */
${semantic.map((s) => `  --kn-color-${s.token}: ${s.light};`).join('\n')}
}

/* Tema oscuro: agrega data-kn-theme="dark" (o la clase .kn-dark) a cualquier contenedor. */
[data-kn-theme='dark'],
.kn-dark {
${semantic.map((s) => `  --kn-color-${s.token}: ${s.dark};`).join('\n')}
}

/* Breakpoints (referencia; las media queries no aceptan variables):
${Object.entries(breakpoints).map(([k, v]) => `   ${k}: ${v}`).join('\n')} */
`;

const scss = `// Konundrm Design System — tokens (SCSS). Generado por scripts/build-tokens.mjs.
${vars.map(([k, v]) => `$kn-${k}: ${v};`).join('\n')}

${Object.entries(breakpoints).map(([k, v]) => `$kn-breakpoint-${k}: ${v};`).join('\n')}
`;

const json = {
  $description: 'Konundrm Design System tokens — https://design.konundrm.cl',
  color: Object.fromEntries(Object.entries(palettes).map(([n, pal]) => [n, pal.steps])),
  semantic: Object.fromEntries(
    semantic.map((s) => {
      const resolve = (v) => {
        const [, name, step] = v.match(/--kn-(\w+)-(\d+)/);
        return palettes[name].steps[step];
      };
      return [s.token, { light: resolve(s.light), dark: resolve(s.dark), use: s.use }];
    }),
  ),
  font: Object.fromEntries(Object.entries(fonts).map(([k, f]) => [k, f.family])),
  typeScale: Object.fromEntries(typeScale.map((t) => [t.token, { size: `${t.size}rem`, lineHeight: t.line, weight: t.weight, font: t.font, letterSpacing: t.tracking }])),
  space,
  radius,
  shadow,
  motion,
  breakpoints,
  zIndex,
};

const tailwind = `/* Konundrm Design System — tema para Tailwind CSS v4.
   Uso: @import "tailwindcss"; @import "./konundrm-tailwind.css"; */
@theme {
${Object.entries(palettes)
  .flatMap(([n, pal]) => Object.entries(pal.steps).map(([s, hex]) => `  --color-kn-${n}-${s}: ${hex};`))
  .join('\n')}
  --font-display: ${fonts.display.family};
  --font-sans: ${fonts.body.family};
  --font-mono: ${fonts.mono.family};
${Object.entries(radius).map(([k, v]) => `  --radius-kn-${k}: ${v};`).join('\n')}
${Object.entries(shadow).map(([k, v]) => `  --shadow-kn-${k}: ${v};`).join('\n')}
${Object.entries(breakpoints).map(([k, v]) => `  --breakpoint-${k}: ${v};`).join('\n')}
}
`;

fs.mkdirSync('src/styles', { recursive: true });
fs.mkdirSync('public/downloads', { recursive: true });
fs.writeFileSync('src/styles/tokens.css', css);
fs.writeFileSync('public/downloads/konundrm-tokens.css', css);
fs.writeFileSync('public/downloads/konundrm-tokens.scss', scss);
fs.writeFileSync('public/downloads/konundrm-tokens.json', JSON.stringify(json, null, 2) + '\n');
fs.writeFileSync('public/downloads/konundrm-tailwind.css', tailwind);
console.log(`Wrote ${vars.length + semantic.length} tokens`);
fs.copyFileSync('src/styles/kn-ui.css', 'public/downloads/konundrm-ui.css');
console.log('Copied src/styles/kn-ui.css to public/downloads/konundrm-ui.css');
