'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { setLenis } from '@/lib/scroll';

export default function SiteMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);

    const lenis = new Lenis({ autoRaf: false, lerp: 0.08 });
    setLenis(lenis);
    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);

    const splits: SplitText[] = [];
    document.querySelectorAll<HTMLElement>('[data-split]').forEach((heading) => {
      const split = new SplitText(heading, { type: 'words', wordsClass: 'split-word' });
      splits.push(split);
      gsap.from(split.words, {
        opacity: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.035,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: heading,
          start: 'top 88%',
          once: true,
        },
      });
    });

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((node) => {
      gsap.from(node, {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 90%',
          once: true,
        },
      });
    });

    const onAnchorClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!(link instanceof HTMLAnchorElement)) return;
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = href === '#top' ? 0 : document.querySelector(href);
      if (target !== 0 && !(target instanceof HTMLElement)) return;
      event.preventDefault();
      lenis.scrollTo(target === 0 ? 0 : (target as HTMLElement), { offset: target === 0 ? 0 : -72 });
    };
    document.addEventListener('click', onAnchorClick);

    const mark = document.querySelector<HTMLElement>('.hero-mark');
    if (mark) {
      gsap.to(mark, {
        y: 48,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    return () => {
      document.removeEventListener('click', onAnchorClick);
      splits.forEach((split) => split.revert());
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      gsap.ticker.remove(onTick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
