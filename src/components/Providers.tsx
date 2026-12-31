'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { dirFor, t, type Lang } from '@/lib/i18n';

type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: ReturnType<typeof t> };
const LanguageContext = createContext<Ctx>({ lang: 'en', setLang: () => {}, tr: t('en') });
export const useLang = () => useContext(LanguageContext);

export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');
  useEffect(() => {
    const saved = localStorage.getItem('noor-lang') as Lang | null;
    if (saved && ['en', 'bn', 'ar'].includes(saved)) setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dirFor(lang);
  }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem('noor-lang', l); };
  return <LanguageContext.Provider value={{ lang, setLang, tr: t(lang) }}>{children}</LanguageContext.Provider>;
}
