import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import en from './en.js';
import ar from './ar.js';

const dictionaries = { en, ar };
const rtlLangs = new Set(['ar', 'he', 'fa', 'ur']);

const I18nContext = createContext({
  lang: 'en',
  dir: 'ltr',
  t: (key) => key,
  setLang: () => {}
});

function getNested(dict, key) {
  return key.split('.').reduce((acc, part) => (acc == null ? undefined : acc[part]), dict);
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return localStorage.getItem('yb.lang') || 'en';
  });

  const dir = rtlLangs.has(lang) ? 'rtl' : 'ltr';

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', dir);
    localStorage.setItem('yb.lang', lang);
  }, [lang, dir]);

  const t = useCallback(
    (key, vars) => {
      const dict = dictionaries[lang] || dictionaries.en;
      const value = getNested(dict, key);
      if (value == null) return key;
      if (typeof value === 'string' && vars) {
        return value.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? String(vars[k]) : `{${k}}`));
      }
      return value;
    },
    [lang]
  );

  const setLang = useCallback((next) => {
    setLangState(next);
  }, []);

  const value = useMemo(() => ({ lang, dir, t, setLang }), [lang, dir, t, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
