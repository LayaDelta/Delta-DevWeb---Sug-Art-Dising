import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import es from './locales/es.json';

const resources = {
  en: { translation: en },
  es: { translation: es },
};

const normalizeLanguage = (lng) => (lng?.startsWith('en') ? 'en' : 'es');

const syncHtmlLang = (lng) => {
  document.documentElement.lang = normalizeLanguage(lng);
};

i18n.on('languageChanged', syncHtmlLang);

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: ['es', 'en'],
    fallbackLng: 'es',
    interpolation: { escapeValue: false },
  });

syncHtmlLang(i18n.resolvedLanguage || i18n.language);

export default i18n;
