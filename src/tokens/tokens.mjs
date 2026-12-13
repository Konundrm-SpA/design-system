// Single source of truth for Konundrm design tokens.
// scripts/build-tokens.mjs turns this into CSS/SCSS/JSON/Tailwind files,
// and the documentation pages import it to render swatches and tables.

export const palettes = {
  amber: {
    name: 'Ámbar Konundrm',
    description: 'Color de marca. Es el engranaje del logo. Úsalo en superficies, ilustraciones y acentos, nunca como color de texto sobre blanco.',
    brandStep: 400,
    steps: {
      50: '#FFF8EB',
      100: '#FEEDCC',
      200: '#FDD99A',
      300: '#FBC466',
      400: '#F6AA3A',
      500: '#E8901C',
      600: '#C87012',
      700: '#A05412',
      800: '#7A4113',
      900: '#5E3312',
    },
  },
  orange: {
    name: 'Naranjo acción',
    description: 'Color de interacción: botones, links, foco y estados activos. El 600 es el naranjo histórico del sitio web; el 700 es el que pasa contraste AA con texto blanco.',
    brandStep: 600,
    steps: {
      50: '#FFF7ED',
      100: '#FFEDD5',
      200: '#FED7AA',
      300: '#FDBA74',
      400: '#FB923C',
      500: '#F97316',
      600: '#EA580C',
      700: '#C2410C',
      800: '#9A3412',
      900: '#7C2D12',
    },
  },
  neutral: {
    name: 'Neutros (slate)',
    description: 'Textos, bordes y fondos. El 950 ("tinta") es el negro del logo.',
    brandStep: 950,
    steps: {
      0: '#FFFFFF',
      50: '#F8FAFC',
      100: '#F1F5F9',
      200: '#E2E8F0',
      300: '#CBD5E1',
      400: '#94A3B8',
      500: '#64748B',
      600: '#475569',
      700: '#334155',
      800: '#1E293B',
      900: '#0F172A',
      950: '#0B0F19',
    },
  },
  green: {
    name: 'Éxito',
    description: 'Confirmaciones y estados positivos.',
    brandStep: 600,
    steps: { 50: '#F0FDF4', 100: '#DCFCE7', 200: '#BBF7D0', 500: '#22C55E', 600: '#16A34A', 700: '#15803D', 800: '#166534' },
  },
  yellow: {
    name: 'Advertencia',
    description: 'Avisos que requieren atención pero no bloquean.',
    brandStep: 700,
    steps: { 50: '#FEFCE8', 100: '#FEF9C3', 200: '#FEF08A', 500: '#EAB308', 600: '#CA8A04', 700: '#A16207', 800: '#854D0E' },
  },
  red: {
    name: 'Error',
    description: 'Errores, validaciones y acciones destructivas.',
    brandStep: 600,
    steps: { 50: '#FEF2F2', 100: '#FEE2E2', 200: '#FECACA', 500: '#EF4444', 600: '#DC2626', 700: '#B91C1C', 800: '#991B1B' },
  },
  blue: {
    name: 'Información',
    description: 'Mensajes informativos y neutros del sistema.',
    brandStep: 600,
    steps: { 50: '#EFF6FF', 100: '#DBEAFE', 200: '#BFDBFE', 500: '#3B82F6', 600: '#2563EB', 700: '#1D4ED8', 800: '#1E40AF' },
  },
};

const p = (name, step) => `var(--kn-${name}-${step})`;

// Semantic tokens: what components use. Light and dark values.
export const semantic = [
  { token: 'bg', light: p('neutral', 0), dark: p('neutral', 950), use: 'Fondo de la página.' },
  { token: 'bg-subtle', light: p('neutral', 50), dark: p('neutral', 900), use: 'Fondos de secciones alternas.' },
  { token: 'surface', light: p('neutral', 0), dark: p('neutral', 900), use: 'Tarjetas, modales, menús.' },
  { token: 'surface-sunken', light: p('neutral', 100), dark: p('neutral', 800), use: 'Campos deshabilitados, código.' },
  { token: 'border', light: p('neutral', 200), dark: p('neutral', 700), use: 'Bordes y divisores.' },
  { token: 'border-strong', light: p('neutral', 300), dark: p('neutral', 600), use: 'Bordes de campos de formulario.' },
  { token: 'text', light: p('neutral', 900), dark: p('neutral', 50), use: 'Texto principal.' },
  { token: 'text-muted', light: p('neutral', 600), dark: p('neutral', 400), use: 'Texto secundario, ayudas.' },
  { token: 'text-subtle', light: p('neutral', 500), dark: p('neutral', 500), use: 'Placeholders, metadatos.' },
  { token: 'text-inverse', light: p('neutral', 0), dark: p('neutral', 950), use: 'Texto sobre fondos oscuros/de acción.' },
  { token: 'brand', light: p('amber', 400), dark: p('amber', 400), use: 'Acento de marca (engranaje).' },
  { token: 'brand-subtle', light: p('amber', 50), dark: p('amber', 900), use: 'Fondos suaves de marca.' },
  { token: 'action', light: p('orange', 700), dark: p('orange', 500), use: 'Botón primario, links.' },
  { token: 'action-hover', light: p('orange', 800), dark: p('orange', 400), use: 'Hover del color de acción.' },
  { token: 'action-subtle', light: p('orange', 50), dark: p('orange', 900), use: 'Fondo de elementos seleccionados.' },
  { token: 'focus', light: p('orange', 600), dark: p('orange', 400), use: 'Anillo de foco.' },
  { token: 'success', light: p('green', 700), dark: p('green', 500), use: 'Texto/ícono de éxito.' },
  { token: 'success-subtle', light: p('green', 50), dark: p('green', 800), use: 'Fondo de éxito.' },
  { token: 'warning', light: p('yellow', 700), dark: p('yellow', 500), use: 'Texto/ícono de advertencia.' },
  { token: 'warning-subtle', light: p('yellow', 50), dark: p('yellow', 800), use: 'Fondo de advertencia.' },
  { token: 'danger', light: p('red', 600), dark: p('red', 500), use: 'Texto/ícono de error, acción destructiva.' },
  { token: 'danger-subtle', light: p('red', 50), dark: p('red', 800), use: 'Fondo de error.' },
  { token: 'info', light: p('blue', 700), dark: p('blue', 500), use: 'Texto/ícono informativo.' },
  { token: 'info-subtle', light: p('blue', 50), dark: p('blue', 800), use: 'Fondo informativo.' },
];

export const fonts = {
  display: { family: "'Montserrat', 'Arial', sans-serif", use: 'Títulos y display' },
  body: { family: "'Inter Variable', 'Inter', 'Segoe UI', 'Roboto', 'Arial', sans-serif", use: 'Texto e interfaz' },
  mono: { family: "'JetBrains Mono', 'Consolas', 'Menlo', monospace", use: 'Código y datos tabulares' },
};

// Type scale (rem, base 16px) — ratio ~1.25 (major third).
export const typeScale = [
  { token: 'display', size: 3.5, line: 1.1, weight: 800, font: 'display', tracking: '-0.02em', use: 'Hero de landing, portadas' },
  { token: 'h1', size: 2.5, line: 1.15, weight: 800, font: 'display', tracking: '-0.015em', use: 'Título de página' },
  { token: 'h2', size: 2, line: 1.2, weight: 700, font: 'display', tracking: '-0.01em', use: 'Secciones' },
  { token: 'h3', size: 1.5, line: 1.3, weight: 700, font: 'display', tracking: '0', use: 'Subsecciones' },
  { token: 'h4', size: 1.25, line: 1.4, weight: 600, font: 'body', tracking: '0', use: 'Títulos de tarjeta' },
  { token: 'body-lg', size: 1.125, line: 1.6, weight: 400, font: 'body', tracking: '0', use: 'Introducciones, leads' },
  { token: 'body', size: 1, line: 1.6, weight: 400, font: 'body', tracking: '0', use: 'Texto por defecto' },
  { token: 'body-sm', size: 0.875, line: 1.5, weight: 400, font: 'body', tracking: '0', use: 'Tablas, ayudas, UI densa' },
  { token: 'caption', size: 0.75, line: 1.4, weight: 500, font: 'body', tracking: '0.01em', use: 'Metadatos, leyendas' },
  { token: 'overline', size: 0.75, line: 1.4, weight: 700, font: 'body', tracking: '0.08em', use: 'Etiquetas en mayúsculas' },
];

export const space = { 0: '0', 1: '0.25rem', 2: '0.5rem', 3: '0.75rem', 4: '1rem', 5: '1.25rem', 6: '1.5rem', 8: '2rem', 10: '2.5rem', 12: '3rem', 16: '4rem', 20: '5rem', 24: '6rem' };

export const radius = { none: '0', sm: '4px', md: '8px', lg: '12px', xl: '16px', full: '9999px' };

export const shadow = {
  xs: '0 1px 2px rgb(11 15 25 / 0.06)',
  sm: '0 1px 3px rgb(11 15 25 / 0.08), 0 1px 2px rgb(11 15 25 / 0.04)',
  md: '0 4px 12px rgb(11 15 25 / 0.08), 0 2px 4px rgb(11 15 25 / 0.04)',
  lg: '0 12px 32px rgb(11 15 25 / 0.12), 0 4px 8px rgb(11 15 25 / 0.04)',
  focus: '0 0 0 3px rgb(234 88 12 / 0.35)',
};

export const motion = {
  'duration-fast': '120ms',
  'duration-base': '200ms',
  'duration-slow': '320ms',
  'ease-standard': 'cubic-bezier(0.2, 0, 0, 1)',
  'ease-enter': 'cubic-bezier(0, 0, 0.2, 1)',
  'ease-exit': 'cubic-bezier(0.4, 0, 1, 1)',
};

export const breakpoints = { sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' };

export const zIndex = { dropdown: 1000, sticky: 1100, overlay: 1200, modal: 1300, toast: 1400, tooltip: 1500 };
