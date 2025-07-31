// lib/i18n.ts
import i18n from 'i18next';
import HttpBackend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next'; // <-- ƏLAVƏ ET

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next) // <-- ƏLAVƏ ET
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'az', 'ru'],
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    backend: {
      loadPath: '/locales/{{lng}}/common.json',
    },
  });

export default i18n;
