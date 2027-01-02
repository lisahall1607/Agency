/**
 * Homepage logo strip.
 *
 * Real logo files live under /public/logos/. Leave `src` unset to keep
 * the text wordmark. See /public/logos/README.md.
 */
export type BrandLogo = {
  name: string;
  wordmark: string;
  src?: string;
  width?: number;
  height?: number;
  displayHeight?: number;
  displayHeightMobile?: number;
};

export const brandLogos: BrandLogo[] = [
  {
    name: 'adidas',
    wordmark: 'adidas',
    src: '/logos/adidas.svg',
    width: 1000,
    height: 140,
    displayHeight: 22,
    displayHeightMobile: 18,
  },
  {
    name: 'Popeyes',
    wordmark: 'Popeyes',
    src: '/logos/popeyes.svg',
    width: 215,
    height: 56,
    displayHeight: 38,
    displayHeightMobile: 32,
  },
  {
    name: 'Estée Lauder',
    wordmark: 'Estée Lauder',
    src: '/logos/estee-lauder.png',
    width: 1486,
    height: 180,
    displayHeight: 20,
    displayHeightMobile: 17,
  },
  {
    name: 'Jo Malone London',
    wordmark: 'Jo Malone',
    src: '/logos/jo-malone.png',
    width: 1372,
    height: 300,
    displayHeight: 40,
    displayHeightMobile: 34,
  },
  {
    name: 'fishtanks.com',
    wordmark: 'fishtanks.com',
    src: '/logos/fishtanks.png',
    width: 697,
    height: 239,
    displayHeight: 42,
    displayHeightMobile: 36,
  },
  {
    name: 'Barkrz',
    wordmark: 'Barkrz',
    src: '/logos/barkrz.png',
    width: 608,
    height: 556,
    displayHeight: 52,
    displayHeightMobile: 44,
  },
  {
    name: 'AviPrep',
    wordmark: 'AviPrep',
    src: '/logos/aviprep.png',
    width: 851,
    height: 170,
    displayHeight: 28,
    displayHeightMobile: 24,
  },
  { name: 'TryFlowly', wordmark: 'TryFlowly' },
  {
    name: 'FosterFi',
    wordmark: 'FosterFi',
    src: '/logos/fosterfi.png',
    width: 1249,
    height: 394,
    displayHeight: 36,
    displayHeightMobile: 30,
  },
  {
    name: 'Dalmatian Rescue SoFL',
    wordmark: 'Dalmatian Rescue SoFL',
    src: '/logos/dalmatian-rescue.png',
    width: 1325,
    height: 735,
    displayHeight: 56,
    displayHeightMobile: 48,
  },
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
