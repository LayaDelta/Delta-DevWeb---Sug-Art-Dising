import { useTranslation } from 'react-i18next';
import Title from '../../atoms/Title/Title';
import VideoProjectCard from '../../molecules/VideoProjectCard/VideoProjectCard';
import { videoAreas, videoProjects } from '../../../data/videoEditing';
import './VideoEditing.css';

const icons = {
  edit: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M4 6h10v12H4zM14 10l6-3v10l-6-3" />
    </svg>
  ),
  sparkles: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3zM18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
    </svg>
  ),
  image: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M4 5h16v14H4zM4 15l4.5-4.5L13 15l3-3 4 4M9 9.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M12 4l8 4-8 4-8-4 8-4zM4 12l8 4 8-4M4 16l8 4 8-4" />
    </svg>
  ),
};

const VideoEditing = () => {
  const { t } = useTranslation();

  return (
    <section id="video-editing" className="video-section section" aria-labelledby="video-title">
      <Title as="h2" id="video-title" text={t('home.videoEditing.title')} />
      <p className="section-lead">{t('home.videoEditing.lead')}</p>

      <div className="video-areas">
        {videoAreas.map((area) => (
          <article key={area.id} className="video-area-card">
            <span className="video-area-card__icon">{icons[area.icon]}</span>
            <Title as="h3" text={t(area.titleKey)} className="video-area-card__title" />
            <p className="video-area-card__text">{t(area.textKey)}</p>
            <ul className="tool-chips" aria-label={t('home.videoEditing.toolsLabel')}>
              {area.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="video-projects">
        <h3 className="video-projects__title">{t('home.videoEditing.projectsTitle')}</h3>
        <p className="video-projects__lead">{t('home.videoEditing.projectsLead')}</p>
        <div className="video-grid">
          {videoProjects.map((project) => (
            <VideoProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoEditing;
