/**
 * Homepage logo strip.
 *
 * Text wordmarks are used until a real logo file is available.
 * To swap one in:
 *   1. Add a grayscale SVG or transparent PNG under /public/logos/
 *   2. Set `src` to that public path, for example "/logos/adidas.svg"
 *
 * Leave `src` unset to keep the text wordmark. See /public/logos/README.md.
 */
export type BrandLogo = {
  name: string;
  wordmark: string;
  src?: string;
};

export const brandLogos: BrandLogo[] = [
  { name: 'adidas', wordmark: 'adidas' },
  { name: 'Popeyes', wordmark: 'Popeyes' },
  { name: 'Estée Lauder', wordmark: 'Estée Lauder' },
  { name: 'Jo Malone', wordmark: 'Jo Malone' },
  { name: 'fishtanks.com', wordmark: 'fishtanks.com' },
  { name: 'Barkrz', wordmark: 'Barkrz' },
  { name: 'AviPrep', wordmark: 'AviPrep' },
  { name: 'TryFlowly', wordmark: 'TryFlowly' },
  { name: 'FosterFi', wordmark: 'FosterFi' },
  { name: 'Dalmatian Rescue SoFL', wordmark: 'Dalmatian Rescue SoFL' },
];

/**
 * Footer profiles. A link is rendered only when `href` is a real URL.
 * Do not point these at "#" and do not invent profile URLs.
 */
export const socialLinks: { label: string; href: string }[] = [
  { label: 'Twitter', href: '' },
  { label: 'LinkedIn', href: '' },
  { label: 'Dribbble', href: '' },
];
