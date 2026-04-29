/**
 * BarQuito POS — Design System Tokens
 *
 * Fuente de verdad para colores, tipografía y espaciado.
 * Derivado del mockup sistema-barquito/ + inspiración ElevenLabs (editorial dark) + Cursor (hairlines).
 * Usar siempre estos tokens — nunca hardcodear valores inline en componentes.
 */

/* ─── COLORES ──────────────────────────────────────────────────
   Paleta de tonos oscuros cálidos con undertone "madera/whisky".
   bg-0 es el más profundo, bg-4 el más elevado.
   ──────────────────────────────────────────────────────────── */
export const colors = {
  /* Backgrounds */
  bg0: '#0c0a09',   // deepest — body, left panel
  bg1: '#151211',   // panels — right panel, sidebars
  bg2: '#1e1a18',   // cards, keypad keys
  bg3: '#2a2522',   // raised / filled state
  bg4: '#38312d',   // hover / pressed state

  /* Hairlines */
  line:  '#2a2522', // default border
  line2: '#3a332f', // stronger border, hover

  /* Texto */
  text1: '#f5f1ea', // primary — headings, values
  text2: '#b8b0a4', // secondary — taglines, descriptions
  text3: '#7a7268', // tertiary — labels, eyebrows
  text4: '#4a4540', // muted — hints, sub-labels

  /* Acento principal — whisky/amber */
  accent:      '#d4a574', // primary CTA, brand mark, active states
  accentSoft:  '#8a6a4a', // filled PIN border, subtle accents

  /* Semánticos */
  green: '#4ade80', // mesa libre, status OK (con glow)
  red:   '#ef4444', // error, PIN incorrecto
  amber: '#e8b557', // mesa con pedido (yellow wall)
  orange:'#f59e0b', // mesa con cuenta pedida
  blue:  '#60a5fa', // mesa reservada

  /* Estados de mesa (HSL — usados como CSS vars en Tailwind) */
  mesaLibre:     'hsl(142 70% 45%)',
  mesaOcupada:   'hsl(25 95% 60%)',
  mesaReservada: 'hsl(221 83% 65%)',
  mesaCerrada:   'hsl(215 16% 57%)',
} as const

/* ─── TIPOGRAFÍA ───────────────────────────────────────────────
   Tres familias. Display serif para headings, sans para body,
   mono para etiquetas técnicas, keypad, hints.
   ──────────────────────────────────────────────────────────── */
export const fonts = {
  display: "'EB Garamond', 'Instrument Serif', 'Times New Roman', serif",
  body:    "'Inter Tight', system-ui, sans-serif",
  mono:    "'JetBrains Mono', monospace",
} as const

/**
 * Escala tipográfica.
 * display-* → font-display (EB Garamond), weight 300–400, tracking negativo.
 * label-*   → font-mono (JetBrains Mono), uppercase, tracking positivo.
 * body-*    → font-body (Inter Tight).
 */
export const typography = {
  displayHero: { fontSize: 88, fontWeight: 300, lineHeight: 0.95,  letterSpacing: '-0.035em' },
  displayLg:   { fontSize: 64, fontWeight: 300, lineHeight: 1.02,  letterSpacing: '-0.04em'  },
  displayMd:   { fontSize: 44, fontWeight: 300, lineHeight: 1,     letterSpacing: '-0.025em' },
  displaySm:   { fontSize: 22, fontWeight: 400, lineHeight: 1,     letterSpacing: '-0.01em'  },
  labelMd:     { fontSize: 11, fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase' as const },
  labelSm:     { fontSize: 10, fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase' as const },
  bodyMd:      { fontSize: 16, fontWeight: 400, lineHeight: 1.5,   letterSpacing: '0.01em'   },
  bodySm:      { fontSize: 15, fontWeight: 400, lineHeight: 1.4,   letterSpacing: '-0.005em' },
} as const

/* ─── RADIOS ───────────────────────────────────────────────────*/
export const radius = {
  sm:   6,
  md:   8,   // keys, badges, brand glyph
  lg:  10,
  xl:  16,
} as const

/* ─── SOMBRAS ──────────────────────────────────────────────────*/
export const shadows = {
  sm: '0 1px 2px rgba(0,0,0,0.4)',
  md: '0 4px 16px rgba(0,0,0,0.5)',
  lg: '0 20px 60px rgba(0,0,0,0.6)',
  greenGlow: `0 0 8px ${colors.green}`,
} as const

/* ─── ANIMACIONES ──────────────────────────────────────────────
   Definidas en index.css como @keyframes.
   Nombres para referencia en style={{ animation: '...' }}.
   ──────────────────────────────────────────────────────────── */
export const animations = {
  shake:        'shake 0.4s ease-in-out',
  orbDrift:     'orbDrift 22s ease-in-out infinite',
  orbDriftRev:  'orbDrift 28s ease-in-out infinite reverse',
  cursorBlink:  'cursorBlink 1.2s ease-in-out infinite',
  dotPop:       'dotPop 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
} as const

/* ─── ESPACIADO ────────────────────────────────────────────────*/
export const spacing = {
  pagePadding:  72,  // left panel padding
  formPadding:  80,  // right panel padding vertical
  formPaddingX: 88,  // right panel padding horizontal
} as const

/* ─── CONVENCIONES DE DISEÑO ───────────────────────────────────
   Reglas que NO cambian durante el desarrollo:

   1. Dark mode SIEMPRE — bg-0 como fondo base.
   2. Sin drop shadows en UI normal — solo hairlines (line / line2).
   3. Accent (#d4a574 whisky) es el ÚNICO color de acción/foco.
   4. EB Garamond weight 300 para todos los headings display.
   5. JetBrains Mono para etiquetas técnicas, uppercase + tracking.
   6. Los colores de estado de mesa usan los CSS vars de Tailwind.
   7. Orbs atmosféricos solo en pantalla de Login (no en app shell).
   8. Border-radius 8px (md) para keys, inputs, brand glyph.
   ──────────────────────────────────────────────────────────── */
