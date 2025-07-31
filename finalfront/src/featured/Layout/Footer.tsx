'use client';

import 'remixicon/fonts/remixicon.css';
import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation('common');

  return (
    <footer className="bg-white text-black mt-10 w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-12 flex flex-col md:flex-row justify-between gap-10">
        <div className="flex-1 max-w-md">
          <h2 className="text-xl font-bold mb-3">{t('newsletter.title')}</h2>
          <p className="text-sm text-gray-600 mb-4">
            {t('newsletter.description')}
          </p>
          <div className="flex border-b border-black">
            <input
              type="email"
              placeholder={t('newsletter.placeholder')}
              className="flex-1 bg-transparent outline-none py-2 text-sm"
            />
            <button className="text-sm px-4 py-2 border border-[#63512d] hover:bg-[#63512d] hover:text-white transition">
              {t('newsletter.button')}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 text-sm flex-1">
          <div>
            <h4 className="font-semibold mb-3">{t('footer.about.title')}</h4>
            <ul className="space-y-1 text-gray-600">
              <li>{t('footer.about.shops')}</li>
              <li>{t('footer.about.contact')}</li>
              <li>{t('footer.about.artists')}</li>
              <li>{t('footer.about.giving')}</li>
              <li>{t('footer.about.press')}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">
              {t('footer.categories.title')}
            </h4>
            <ul className="space-y-1 text-gray-600">
              <li>{t('footer.categories.new')}</li>
              <li>{t('footer.categories.earrings')}</li>
              <li>{t('footer.categories.rings')}</li>
              <li>{t('footer.categories.necklace')}</li>
              <li>{t('footer.categories.bracelets')}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t('footer.info.title')}</h4>
            <ul className="space-y-1 text-gray-600">
              <li>{t('footer.info.faq')}</li>
              <li>{t('footer.info.size')}</li>
              <li>{t('footer.info.shipping')}</li>
              <li>{t('footer.info.status')}</li>
              <li>{t('footer.info.exchange')}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t w-full px-4 md:px-10 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <span>{t('footer.copyright')}</span>
        <div className="flex space-x-4 mt-3 md:mt-0">
          <button className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-[#63512d] hover:text-white">
            <i className="ri-facebook-fill"></i>
          </button>
          <button className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-[#63512d] hover:text-white">
            <i className="ri-twitter-x-fill"></i>
          </button>
          <button className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-[#63512d] hover:text-white">
            <i className="ri-whatsapp-line"></i>
          </button>
          <button className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-[#63512d] hover:text-white">
            <i className="ri-tiktok-fill"></i>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
