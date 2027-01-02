'use client';

import { useEffect } from 'react';
import { INTRO_STORAGE_KEY } from '@/lib/intro';

export default function IntroLoader() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('intro-pending')) return;

    const finish = () => {
      root.classList.remove('intro-pending');
      root.classList.add('intro-done');
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
      } catch {
        // Session storage can be blocked. The loader still leaves.
      }
      window.dispatchEvent(new Event('modulr:intro-done'));
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish();
    };

    const timer = window.setTimeout(finish, 1100);
    window.addEventListener('keydown', onKey);
    const button = document.querySelector('.intro-skip');
    button?.addEventListener('click', finish);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      button?.removeEventListener('click', finish);
    };
  }, []);

  return (
    <div className="intro-loader" role="dialog" aria-label="Modulr" aria-modal="true">
      <div className="intro-mark" aria-hidden="true">
        <span className="intro-block intro-block-a" />
        <span className="intro-block intro-block-b" />
        <span className="intro-block intro-block-c" />
      </div>
      <button type="button" className="intro-skip">Skip</button>
    </div>
  );
}
