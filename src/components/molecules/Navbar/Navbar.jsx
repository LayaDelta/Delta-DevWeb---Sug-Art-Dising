import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { smoothScrollTo } from '../../../utils/scroll';
import { assetUrl } from '../../../utils/asset';
import Logo from '../../atoms/Logo/Logo';
import LanguageSwitcher from '../../atoms/LanguageSwitcher/LanguageSwitcher';
import './Navbar.css';

const Navbar = () => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    smoothScrollTo(id, 84);
    closeMenu();
  };

  return (
    <header className="navbar">
      <a className="skip-link" href="#home">{t('navbar.skip')}</a>
      <a
        className="navbar-logo"
        href="#home"
        onClick={(e) => scrollToSection(e, 'home')}
        aria-label={t('navbar.home')}
      >
        <Logo
          title="</Delta-DevWeb\>"
          subtitle="Hollow Mind"
          imglogo={assetUrl('assets/icons/logo-192.webp')}
        />
      </a>

      <nav
        id="main-nav"
        className={`navbar-links ${isMenuOpen ? 'open' : ''}`}
        aria-label={t('navbar.navigation')}
      >
        <a href="#home" onClick={(e) => scrollToSection(e, 'home')}>{t('navbar.home')}</a>
        <a href="#about" onClick={(e) => scrollToSection(e, 'about')}>{t('navbar.about')}</a>
        <a href="#skills" onClick={(e) => scrollToSection(e, 'skills')}>{t('navbar.skills')}</a>
        <a href="#video-editing" onClick={(e) => scrollToSection(e, 'video-editing')}>{t('navbar.video')}</a>
        <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>{t('navbar.contact')}</a>
      </nav>

      <div className="navbar-controls">
        <LanguageSwitcher />
        <button
          type="button"
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={t('navbar.menu')}
          aria-expanded={isMenuOpen}
          aria-controls="main-nav"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <button
        type="button"
        className={`navbar-overlay ${isMenuOpen ? 'open' : ''}`}
        onClick={closeMenu}
        aria-label={t('navbar.closeMenu')}
        tabIndex={isMenuOpen ? 0 : -1}
      />
    </header>
  );
};

export default Navbar;

