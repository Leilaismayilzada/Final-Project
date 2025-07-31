'use client';

import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <select
      value={i18n.language}
      onChange={changeLanguage}
      className="bg-transparent text-black outline-none text-sm px-2 py-1 cursor-pointer"
    >
      <option value="en">🇬🇧 EN</option>
      <option value="az">🇦🇿 AZ</option>
      <option value="ru">🇷🇺 RU</option>
    </select>
  );
};

export default LanguageSwitcher;
