'use client';

import { useEffect, useRef } from 'react';

export default function SiteCursor() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = cursor.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const root = document.documentElement;
    root.classList.add('has-cursor');

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let frame = 0;
    let seen = false;
    let lastTarget: EventTarget | null = null;

    const setMode = (target: EventTarget | null) => {
      const element = target instanceof HTMLElement ? target : null;
      const card = element?.closest('.project-card');
      const interactive = element?.closest('a, button, input, select, textarea');
      node.classList.toggle('is-view', Boolean(card));
      node.classList.toggle('is-link', Boolean(interactive) && !card);
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!seen) {
        seen = true;
        cx = x;
        cy = y;
        node.classList.add('is-ready');
      }
      lastTarget = event.target;
      setMode(event.target);
    };

    const onLeave = () => {
      node.classList.remove('is-link', 'is-view');
    };

    const onScroll = () => {
      setMode(document.elementFromPoint(x, y));
    };

    const tick = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      node.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    frame = window.requestAnimationFrame(tick);

    return () => {
      root.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="site-cursor" ref={cursor} aria-hidden="true">
      <span className="site-cursor-ring" />
      <span className="site-cursor-label">View</span>
    </div>
  );
}
