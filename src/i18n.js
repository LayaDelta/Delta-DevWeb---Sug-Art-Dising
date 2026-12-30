import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import es from './locales/es.json';

const resources = {
  en: { translation: en },
  es: { translation: es },
};

const metaByLanguage = {
  es: {
    title: 'Juan Miguel Laya Muñoz | Desarrollador Web',
    description:
      'Portafolio de Juan Miguel Laya Muñoz, Desarrollador Web: React, JavaScript, HTML, CSS y edición de video con CapCut Pro, Premiere Pro, After Effects y Photoshop.',
  },
  en: {
    title: 'Juan Miguel Laya Muñoz | Web Developer',
    description:
      'Portfolio of Juan Miguel Laya Muñoz, Web Developer: React, JavaScript, HTML, CSS and video editing with CapCut Pro, Premiere Pro, After Effects and Photoshop.',
  },
};

const normalizeLanguage = (lng) => (lng?.startsWith('en') ? 'en' : 'es');

const setMetaContent = (selector, content) => {
  const element = document.querySelector(selector);
  if (element) element.setAttribute('content', content);
};

const syncDocumentLanguage = (lng) => {
  const language = normalizeLanguage(lng);
  const meta = metaByLanguage[language];
  document.documentElement.lang = language;
  document.title = meta.title;
  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[property="og:locale"]', language === 'en' ? 'en_US' : 'es_VE');
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);
};

i18n.on('languageChanged', syncDocumentLanguage);

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: ['es', 'en'],
    fallbackLng: 'es',
    interpolation: { escapeValue: false },
  });

syncDocumentLanguage(i18n.resolvedLanguage || i18n.language);

export default i18n;
