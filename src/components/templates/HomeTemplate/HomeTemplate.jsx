import { lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { skills } from '../../../data/skills';
import LazyMount from '../../molecules/LazyMount/LazyMount';
import AboutSection from '../../organisms/AboutSection/AboutSection';
import SkillWall from '../../organisms/SkillWall/SkillWall';
import WelcomeSection from '../../organisms/WelcomeSection/WelcomeSection';
import { assetUrl } from '../../../utils/asset';
import './HomeTemplate.css';

const VideoEditing = lazy(() => import('../../organisms/VideoEditing/VideoEditing'));
const ContactSection = lazy(() => import('../../organisms/ContactSection/ContactSection'));

const HomeTemplate = () => {
  const { t } = useTranslation();

  return (
    <main className="home-template-container">
      <div id="home">
        <WelcomeSection
          imgSrc={assetUrl('assets/icons/logo-192.webp')}
          titleText={t('home.welcome.title')}
          paragraphText={t('home.welcome.paragraph')}
        />
      </div>

      <AboutSection />

      <div id="skills">
        <SkillWall
          title={t('home.skills.title')}
          text={t('home.skills.text')}
          skills={skills}
        />
      </div>

      <LazyMount id="video-editing" minHeight={520}>
        <VideoEditing />
      </LazyMount>

      <LazyMount id="contact" minHeight={480}>
        <ContactSection />
      </LazyMount>
    </main>
  );
};

export default HomeTemplate;

