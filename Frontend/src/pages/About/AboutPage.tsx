import React from 'react';
import './AboutPage.css';
import { useLanguage, useTranslations } from '../../locales/LanguageContext';

interface AboutPageProps {
  onBackHome: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onBackHome }) => {
  const t = useTranslations();
  const { language } = useLanguage();

  return (
    <section className="about-page" dir={language === 'he' ? 'rtl' : 'ltr'}>
      <div className="about-overlay" />

      <button type="button" className="about-back-button" onClick={onBackHome}>
        <span aria-hidden="true">←</span>
        {t.about.backHome}
      </button>

      <div className="about-content">
        <h1 className="about-description">{t.about.description}</h1>
        <p className="about-developer">{t.about.developer}</p>
      </div>
    </section>
  );
};
