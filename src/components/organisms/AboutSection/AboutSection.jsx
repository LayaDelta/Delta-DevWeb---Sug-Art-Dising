import { useTranslation } from 'react-i18next';
import Title from '../../atoms/Title/Title';
import './AboutSection.css';

const AboutSection = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="about-section section" aria-labelledby="about-title">
      <Title as="h2" id="about-title" text={t('home.about.title')} />
      <p className="section-lead">{t('home.about.lead')}</p>

      <div className="about-grid">
        <article className="about-card">
          <h3 className="about-card__title">{t('home.about.educationTitle')}</h3>
          <ul className="about-list">
            <li>
              <span className="about-item__title">{t('home.about.degree')}</span>
              <span className="about-item__meta">{t('home.about.university')}</span>
              <span className="about-badge">{t('home.about.status')}</span>
            </li>
            <li>
              <span className="about-item__title">{t('home.about.highSchool')}</span>
              <span className="about-item__meta">
                {t('home.about.highSchoolPlace')} · {t('home.about.year')}
              </span>
            </li>
          </ul>
        </article>

        <article className="about-card">
          <h3 className="about-card__title">{t('home.about.experienceTitle')}</h3>
          <p className="about-role">{t('home.about.experienceRole')}</p>
          <p className="about-note">{t('home.about.note')}</p>
        </article>

        <article className="about-card about-card--wide">
          <h3 className="about-card__title">{t('home.about.detailsTitle')}</h3>
          <dl className="about-details">
            <div>
              <dt>{t('home.about.locationLabel')}</dt>
              <dd>{t('home.about.location')}</dd>
            </div>
            <div>
              <dt>{t('home.about.languageLabel')}</dt>
              <dd>{t('home.about.language')}</dd>
            </div>
            <div>
              <dt>{t('home.about.osLabel')}</dt>
              <dd>{t('home.about.os')}</dd>
            </div>
            <div>
              <dt>{t('home.about.officeLabel')}</dt>
              <dd>{t('home.about.office')}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
};

export default AboutSection;
