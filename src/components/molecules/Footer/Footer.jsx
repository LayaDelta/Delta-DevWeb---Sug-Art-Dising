import { useTranslation } from 'react-i18next';
import { assetUrl } from '../../../utils/asset';
import Logo from '../../atoms/Logo/Logo';
import Paragraph from '../../atoms/Paragraph/Paragraph';
import Title from '../../atoms/Title/Title';
import './Footer.css';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="logo">
        <Logo
          title="</Delta-DevWeb\>"
          subtitle="Hollow Mind"
          imglogo={assetUrl('assets/icons/logo-192.webp')}
        />
      </div>

      <div className="footer-section">
        <Title as="h2" text={t('footer.contact')} />
        <Paragraph>
          {t('footer.email')}:{' '}
          <a href="mailto:juanmlaya0406@gmail.com">juanmlaya0406@gmail.com</a>
        </Paragraph>
        <Paragraph>
          {t('footer.phone')}:{' '}
          <a href="tel:+584264840215">+58 426-4840215</a>
        </Paragraph>
        <Paragraph text={`${t('footer.location')}: ${t('footer.locationValue')}`} />
      </div>

      <div className="footer-section social-section">
        <Title as="h2" text={t('footer.socialNetworks')} />
        <div className="social-buttons">
          <a
            href="https://www.linkedin.com/in/juan-miguel-laya-mu%C3%B1oz-124232309/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-button linkedin"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/LayaDelta"
            target="_blank"
            rel="noopener noreferrer"
            className="social-button github"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="copyright">{t('footer.copyright')}</div>
    </footer>
  );
};

export default Footer;

