# Logo files

The “Trusted by” strip on the homepage uses text wordmarks until official logo files are added.

To replace a wordmark:

1. Export a grayscale SVG (preferred) or a PNG with a transparent background.
2. Save it in this folder. Example: `public/logos/adidas.svg`.
3. In `app/brand-logos.ts`, set `src` for that brand:

```ts
{ name: 'adidas', wordmark: 'adidas', src: '/logos/adidas.svg' }
```

The site displays logo images in grayscale. On the light theme they are darkened so a white-on-dark file stays readable. Leave `src` empty to keep the text wordmark.

Only add files you have the rights to use.
