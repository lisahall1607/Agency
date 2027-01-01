import localFont from 'next/font/local';

export const display = localFont({
  src: [
    {
      path: '../public/fonts/JTSL5QESUXATU47LCPUNHZQBDDIWDOSW.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/Z3MGHFHX6DCTLQ55LJYRJ5MDCZPMFZU6.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: 'Arial',
});

export const text = localFont({
  src: [
    {
      path: '../public/fonts/KFIAZD4RUMEZIYV6FQ3T3GP5PDBDB6JY.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/7AHDUZ4A7LFLVFUIFSARGIWCRQJHISQP.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/GHM6WVH6MILNYOOCXHXB5GTSGNTMGXZR.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-text',
  display: 'swap',
  adjustFontFallback: 'Arial',
});
