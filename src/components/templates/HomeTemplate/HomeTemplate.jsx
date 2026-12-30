import { lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { skills } from '../../../data/skills';
import AboutSection from '../../organisms/AboutSection/AboutSection';
import ContactSection from '../../organisms/ContactSection/ContactSection';
import SkillWall from '../../organisms/SkillWall/SkillWall';
import WelcomeSection from '../../organisms/WelcomeSection/WelcomeSection';
import { assetUrl } from '../../../utils/asset';
import './HomeTemplate.css';

const VideoEditing = lazy(() => import('../../organisms/VideoEditing/VideoEditing'));

const HomeTemplate = () => {
  const { t } = useTranslation();

  return (
    <main className="home-template-container">
      <div id="home">
        <WelcomeSection
          imgSrc={assetUrl('assets/icons/logo-384.webp')}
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

      <Suspense fallback={null}>
        <VideoEditing />
      </Suspense>

      <ContactSection />
    </main>
  );
};

export default HomeTemplate;
