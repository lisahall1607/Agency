'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { setLenis } from '@/lib/scroll';

function maskLines(split: SplitText) {
  split.lines.forEach((line) => {
    if (line.parentElement?.classList.contains('split-mask')) return;
    const mask = document.createElement('span');
    mask.className = 'split-mask';
    line.parentNode?.insertBefore(mask, line);
    mask.appendChild(line);
  });
}

function releaseMasks(lines: Element[]) {
  lines.forEach((line) => {
    const mask = line.parentElement;
    if (mask?.classList.contains('split-mask')) mask.style.overflow = 'visible';
  });
}

export default function SiteMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

    const lenis = new Lenis({ autoRaf: false, lerp: 0.08 });
    setLenis(lenis);
    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);

    const splits: SplitText[] = [];
    const desktop = window.matchMedia('(min-width: 901px)').matches;
    const refreshTriggers = () => {
      ScrollTrigger.refresh();
    };

    let heroSplit: SplitText | null = null;
    let heroPlayed = false;

    const prepareHero = () => {
      const hero = document.querySelector<HTMLElement>('.hero-headline');
      if (!hero || heroSplit) return;
      heroSplit = new SplitText(hero, { type: 'lines', linesClass: 'split-line' });
      splits.push(heroSplit);
      maskLines(heroSplit);
      gsap.set(heroSplit.lines, { yPercent: 110 });
    };

    const playHero = () => {
      if (heroPlayed) return;
      heroPlayed = true;
      prepareHero();
      if (!heroSplit) return;
      gsap.to(heroSplit.lines, {
        yPercent: 0,
        duration: 0.42,
        stagger: 0.04,
        ease: 'power3.out',
        overwrite: true,
        onComplete: () => {
          if (!heroSplit) return;
          gsap.set(heroSplit.lines, { clearProps: 'transform' });
          releaseMasks(heroSplit.lines);
        },
      });
    };

    const introPending = document.documentElement.classList.contains('intro-pending');
    if (introPending) prepareHero();
    else playHero();

    const onIntroDone = () => {
      playHero();
      requestAnimationFrame(refreshTriggers);
    };
    window.addEventListener('modulr:intro-done', onIntroDone);
    window.addEventListener('load', refreshTriggers);
    document.fonts?.ready.then(refreshTriggers).catch(() => undefined);
    const heroFallback = window.setTimeout(() => {
      playHero();
      refreshTriggers();
    }, 1400);

    document.querySelectorAll<HTMLElement>('[data-split]').forEach((heading) => {
      if (heading.classList.contains('hero-headline')) return;
      const split = new SplitText(heading, { type: 'lines', linesClass: 'split-line' });
      splits.push(split);
      maskLines(split);
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 0.55,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: heading,
          start: 'top 88%',
          once: true,
        },
        onComplete: () => {
          gsap.set(split.lines, { clearProps: 'transform' });
          releaseMasks(split.lines);
        },
      });
    });

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((node, index) => {
      gsap.from(node, {
        y: 28,
        duration: 0.7,
        delay: (index % 4) * 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 90%',
          once: true,
        },
      });
    });

    document.querySelectorAll<HTMLElement>('.project-card').forEach((card) => {
      gsap.fromTo(
        card,
        { clipPath: 'inset(10% 0 10% 0)' },
        {
          clipPath: 'inset(0% 0 0% 0)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        },
      );
    });

    const mark = document.querySelector<HTMLElement>('.hero-mark');
    const slices = gsap.utils.toArray<HTMLElement>('.hero-mark-slice');
    if (mark && slices.length === 3) {
      const explode = gsap.timeline({
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            mark.classList.toggle('is-exploded', self.progress > 0.04 && self.progress < 0.96);
          },
        },
      });
      explode
        .to(slices[0], { y: -10, x: -14, ease: 'none' }, 0)
        .to(slices[1], { y: -4, x: 2, ease: 'none' }, 0)
        .to(slices[2], { y: 12, x: 16, ease: 'none' }, 0)
        .to(slices, { y: 0, x: 0, ease: 'none' }, 0.55);
    }

    const magnets = document.querySelectorAll<HTMLElement>('.hero-cta .text-link, .audit-cta .text-link');
    const magnetCleanups: Array<() => void> = [];
    if (window.matchMedia('(pointer: fine)').matches) {
      magnets.forEach((link) => {
        const onMove = (event: PointerEvent) => {
          const rect = link.getBoundingClientRect();
          const dx = event.clientX - (rect.left + rect.width / 2);
          const dy = event.clientY - (rect.top + rect.height / 2);
          gsap.to(link, { x: dx * 0.18, y: dy * 0.22, duration: 0.3, ease: 'power3.out' });
        };
        const onLeave = () => {
          gsap.to(link, { x: 0, y: 0, duration: 0.45, ease: 'power3.out' });
        };
        link.addEventListener('pointermove', onMove);
        link.addEventListener('pointerleave', onLeave);
        magnetCleanups.push(() => {
          link.removeEventListener('pointermove', onMove);
          link.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    const preview = document.querySelector<HTMLElement>('.work-preview');
    const previewTitle = preview?.querySelector('strong');
    const previewMeta = preview?.querySelector('span');
    const onPreviewMove = (event: PointerEvent) => {
      if (!preview) return;
      const x = Math.min(event.clientX + 28, window.innerWidth - 248);
      const above = event.clientY - 168;
      const y = above > 16 ? above : Math.min(event.clientY + 36, window.innerHeight - 148);
      preview.style.transform = `translate3d(${Math.max(16, x)}px, ${Math.max(16, y)}px, 0)`;
    };
    document.querySelectorAll<HTMLElement>('.project-card').forEach((card) => {
      card.addEventListener('pointerenter', () => {
        if (!preview || !previewTitle || !previewMeta) return;
        previewTitle.textContent = card.querySelector('h3')?.textContent || '';
        previewMeta.textContent = card.querySelector('.project-tag')?.textContent || '';
        preview.classList.add('is-on');
      });
      card.addEventListener('pointerleave', () => preview?.classList.remove('is-on'));
    });
    window.addEventListener('pointermove', onPreviewMove, { passive: true });
    let previewX = 0;
    let previewY = 0;
    const onPreviewMoveTracked = (event: PointerEvent) => {
      previewX = event.clientX;
      previewY = event.clientY;
      onPreviewMove(event);
    };
    window.removeEventListener('pointermove', onPreviewMove);
    window.addEventListener('pointermove', onPreviewMoveTracked, { passive: true });
    const hidePreview = () => {
      const under = document.elementFromPoint(previewX, previewY);
      if (!(under instanceof HTMLElement) || !under.closest('.project-card')) {
        preview?.classList.remove('is-on');
      }
    };
    window.addEventListener('scroll', hidePreview, { passive: true });

    if (desktop) {
      const track = document.querySelector<HTMLElement>('.platform-track');
      const pin = document.querySelector<HTMLElement>('.platform-pin');
      if (track && pin) {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${distance() + window.innerHeight * 0.4}`,
            pin: true,
            pinSpacing: true,
            pinType: 'fixed',
            scrub: true,
            invalidateOnRefresh: true,
            onToggle: (self) => {
              pin.classList.toggle('is-pinned', self.isActive);
            },
          },
        });
      }

      const process = document.querySelector<HTMLElement>('.process');
      const fill = document.querySelector<HTMLElement>('.process-progress span');
      if (process && fill) {
        const rows = [...process.querySelectorAll<HTMLElement>('.process-row')];
        const labels = rows.map((row) => row.querySelector('.index')?.textContent || '');
        let shownStep = 0;
        let countTween: gsap.core.Tween | null = null;
        const restore = () => {
          countTween?.kill();
          countTween = null;
          shownStep = 0;
          rows.forEach((row, index) => {
            row.classList.remove('is-active');
            const indexNode = row.querySelector('.index');
            if (indexNode) indexNode.textContent = labels[index];
          });
        };
        ScrollTrigger.create({
          trigger: process,
          start: 'top top',
          end: '+=140%',
          pin: true,
          pinSpacing: true,
          pinType: 'fixed',
          scrub: true,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            process.classList.toggle('is-pinned', self.isActive);
            if (!self.isActive) restore();
          },
          onUpdate: (self) => {
            fill.style.transform = `scaleX(${self.progress})`;
            const step = Math.min(rows.length, Math.floor(self.progress * rows.length) + 1);
            rows.forEach((row, index) => {
              row.classList.toggle('is-active', index < step);
              const indexNode = row.querySelector('.index');
              if (indexNode && index !== step - 1) indexNode.textContent = labels[index];
            });
            if (step === shownStep) return;
            shownStep = step;
            const indexNode = rows[step - 1]?.querySelector('.index');
            if (!indexNode) return;
            countTween?.kill();
            const counter = { value: 0 };
            countTween = gsap.to(counter, {
              value: step,
              duration: 0.45,
              ease: 'power2.out',
              onUpdate: () => {
                indexNode.textContent = `0${Math.round(counter.value)}`;
              },
              onComplete: () => {
                indexNode.textContent = labels[step - 1];
              },
            });
          },
        });
      }
    }

    const wordmark = document.querySelectorAll<HTMLElement>('.footer-wordmark span');
    if (wordmark.length) {
      gsap.from(wordmark, {
        yPercent: 110,
        duration: 0.7,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.footer-wordmark',
          start: 'top 92%',
          once: true,
        },
      });
    }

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

    requestAnimationFrame(refreshTriggers);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      window.clearTimeout(heroFallback);
      window.removeEventListener('modulr:intro-done', onIntroDone);
      window.removeEventListener('load', refreshTriggers);
      window.removeEventListener('pointermove', onPreviewMoveTracked);
      window.removeEventListener('scroll', hidePreview);
      magnetCleanups.forEach((cleanup) => cleanup());
      splits.forEach((split) => split.revert());
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      gsap.ticker.remove(onTick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
