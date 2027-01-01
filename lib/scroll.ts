import type Lenis from 'lenis';

let lenis: Lenis | null = null;

export function setLenis(next: Lenis | null) {
  lenis = next;
}

export function scrollToTarget(target: HTMLElement | number) {
  if (lenis) {
    lenis.scrollTo(target, { offset: target === 0 ? 0 : -72 });
    return;
  }
  const top =
    typeof target === 'number'
      ? 0
      : target.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: 'auto' });
}
