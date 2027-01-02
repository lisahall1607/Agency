export const INTRO_STORAGE_KEY = 'modulr-intro';

/** Runs before paint so the first-visit loader can cover the page without a flash. */
export const introInitScript = `(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(sessionStorage.getItem(${JSON.stringify(INTRO_STORAGE_KEY)})==='1')return;document.documentElement.classList.add('intro-pending');}catch(e){}})();`;
