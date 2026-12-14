import { ImageResponse } from 'next/og';

export const socialCardSize = { width: 1200, height: 630 };
export const socialCardContentType = 'image/png';
export const socialCardAlt =
  'Modulr — Fort Lauderdale web design for contractors, startups, and small businesses in South Florida';

export function SocialCard() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0a0a0a',
          color: '#ffffff',
          padding: '72px',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            letterSpacing: 6,
            color: '#a5b4fc',
            textTransform: 'uppercase',
          }}
        >
          Modulr · Fort Lauderdale
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -1.5,
            maxWidth: 980,
          }}
        >
          Web design for contractors, startups, and small businesses
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 30,
            color: '#c4c4c4',
          }}
        >
          South Florida · Free website audit by email
        </div>
      </div>
    ),
    { ...socialCardSize }
  );
}
