import localFont from 'next/font/local';

export const manrope = localFont({
  src: [
    { path: '../fonts/manrope-latin-wght-normal.woff2', weight: '200 800', style: 'normal' },
    { path: '../fonts/manrope-latin-ext-wght-normal.woff2', weight: '200 800', style: 'normal' },
  ],
  variable: '--font-manrope',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'Helvetica Neue', 'Arial'],
});

/*
 * Arabic fonts load only their Arabic subset. A unicode-range limits them to Arabic
 * script, so Latin words inside Arabic text (Full-Stack, ERP, React) and digits fall
 * through to Manrope, keeping the brand's Latin face consistent across both locales.
 */
// (next/font requires the descriptor to be written literally in each call.)

/** Arabic display: El Messiri (headings, hero name, quotes, titles). */
export const arDisplay = localFont({
  src: [
    { path: '../fonts/el-messiri-arabic-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/el-messiri-arabic-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/el-messiri-arabic-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/el-messiri-arabic-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-ar-display',
  display: 'swap',
  declarations: [{ prop: 'unicode-range', value: 'U+0600-06FF, U+0750-077F, U+0870-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F' }],
  // No metric-adjusted local fallback face: it would have no unicode-range and catch Latin
  // glyphs before Manrope. The CSS stack provides the fallback instead.
  adjustFontFallback: false,
});

/** Arabic body / UI: Alexandria (variable weight). */
export const arBody = localFont({
  src: [{ path: '../fonts/alexandria-arabic-wght-normal.woff2', weight: '100 900', style: 'normal' }],
  variable: '--font-ar-body',
  display: 'swap',
  declarations: [{ prop: 'unicode-range', value: 'U+0600-06FF, U+0750-077F, U+0870-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F' }],
  // No metric-adjusted local fallback face: it would have no unicode-range and catch Latin
  // glyphs before Manrope. The CSS stack provides the fallback instead.
  adjustFontFallback: false,
});
