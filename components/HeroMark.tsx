'use client';

import { useEffect, useRef } from 'react';

const MAX_TILT = 15;

export default function HeroMark() {
  const tilt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = tilt.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      targetX = Math.max(-MAX_TILT, Math.min(MAX_TILT, ny * -18));
      targetY = Math.max(-MAX_TILT, Math.min(MAX_TILT, nx * 18));
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.07;
      currentY += (targetY - currentY) * 0.07;
      node.style.transform = `perspective(900px) rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;
      frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hero-mark" aria-hidden="true">
      <div className="hero-mark-tilt" ref={tilt}>
        <div className="hero-mark-stack">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="hero-mark-fallback hero-mark-base" width={420} height={420} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="hero-mark-fallback hero-mark-slice slice-a" width={420} height={420} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="hero-mark-fallback hero-mark-slice slice-b" width={420} height={420} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="hero-mark-fallback hero-mark-slice slice-c" width={420} height={420} />
        </div>
      </div>
    </div>
  );
}
