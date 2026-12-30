import { useTranslation } from 'react-i18next';
import Button from '../../atoms/Button/Button';
import { assetUrl } from '../../../utils/asset';
import './WelcomeSection.css';

const WelcomeSection = ({ imgSrc, titleText, paragraphText }) => {
  const { t } = useTranslation();
  const imgSrcSet = [96, 192, 384]
    .map((width) => `${assetUrl(`assets/icons/logo-${width}.webp`)} ${width}w`)
    .join(', ');

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="welcome-section" aria-labelledby="hero-title">
      <div className="profile-img-container">
        <img
          src={imgSrc}
          srcSet={imgSrcSet}
          sizes="(min-width: 900px) 230px, 120px"
          alt={t('home.welcome.photoAlt')}
          width="192"
          height="192"
          decoding="async"
          fetchPriority="high"
        />
      </div>
      <div className="welcome-text">
        <p className="hero-eyebrow">{t('home.welcome.eyebrow')}</p>
        <h1 id="hero-title" className="hero-title">{titleText}</h1>
        <p className="hero-role">{t('home.welcome.role')}</p>
        <p className="hero-paragraph">{paragraphText}</p>
        <div className="hero-actions">
          <Button onClick={() => scrollTo('video-editing')}>{t('home.welcome.ctaVideo')}</Button>
          <Button variant="secondary" onClick={() => scrollTo('contact')}>
            {t('home.welcome.ctaContact')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;

