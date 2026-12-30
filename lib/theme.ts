/** Flip this to 'light' later if the site should open in the light theme. */
export const DEFAULT_THEME = 'dark';

export const THEME_STORAGE_KEY = 'modulr-theme';

export const themeInitScript = `(function(){try{var stored=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});var theme=(stored==='light'||stored==='dark')?stored:${JSON.stringify(DEFAULT_THEME)};document.documentElement.setAttribute('data-theme',theme);document.documentElement.style.colorScheme=theme;}catch(e){document.documentElement.setAttribute('data-theme',${JSON.stringify(DEFAULT_THEME)});}})();`;
