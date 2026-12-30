import { useTranslation } from 'react-i18next';
import './LanguageSwitcher.css';

const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();
  const current = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'es';

  const changeLanguage = (lng) => {
    if (lng !== current) i18n.changeLanguage(lng);
  };

  return (
    <div className="language-switcher" role="group" aria-label={t('navbar.language')}>
      <button
        type="button"
        className={`language-btn ${current === 'es' ? 'active' : ''}`}
        onClick={() => changeLanguage('es')}
        aria-pressed={current === 'es'}
        lang="es"
      >
        ES
      </button>
      <button
        type="button"
        className={`language-btn ${current === 'en' ? 'active' : ''}`}
        onClick={() => changeLanguage('en')}
        aria-pressed={current === 'en'}
        lang="en"
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;
