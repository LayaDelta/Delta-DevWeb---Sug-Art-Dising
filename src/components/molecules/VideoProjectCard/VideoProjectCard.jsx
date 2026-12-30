import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { assetUrl } from '../../../utils/asset';
import './VideoProjectCard.css';

const getEmbedUrl = (url) => {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      return `https://www.youtube-nocookie.com/embed/${parsed.pathname.slice(1)}?autoplay=1`;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v');
      if (id) return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
      if (parsed.pathname.startsWith('/embed/')) return url;
    }
    if (parsed.hostname.includes('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean).pop();
      if (id) return `https://player.vimeo.com/video/${id}?autoplay=1`;
    }
    return url;
  } catch {
    return url;
  }
};

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.52.85l11-6.5a1 1 0 0 0 0-1.7l-11-6.5A1 1 0 0 0 8 5.5Z" />
  </svg>
);

const VideoProjectCard = ({ project }) => {
  const { t } = useTranslation();
  const [isPlaying, setIsPlaying] = useState(false);
  const isLocalVideo = Boolean(project.videoSrc);
  const hasVideo = Boolean(project.videoUrl || project.videoSrc);
  const title = t(project.titleKey);
  const description = t(project.descriptionKey);
  const poster = project.thumbnail ? assetUrl(project.thumbnail) : undefined;

  if (!hasVideo) {
    return (
      <article className="video-card video-card--upcoming">
        <div className="video-card__media">
          <span className="video-card__badge">{t('home.videoEditing.upcomingBadge')}</span>
          <div
            className="video-card__placeholder"
            role="img"
            aria-label={t('home.videoEditing.thumbnailAlt')}
          >
            <span className="video-card__placeholder-icon">
              <PlayIcon />
            </span>
            <span className="video-card__placeholder-label">{t('home.videoEditing.upcomingBadge')}</span>
          </div>
        </div>
        <div className="video-card__body">
          <h4 className="video-card__title">{title}</h4>
          <p className="video-card__description">{description}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="video-card">
      <div className="video-card__media">
        {isPlaying ? (
          isLocalVideo ? (
            <video
              className="video-card__video"
              controls
              autoPlay
              playsInline
              preload="none"
              poster={poster}
            >
              <source src={assetUrl(project.videoSrc)} type="video/mp4" />
            </video>
          ) : (
            <iframe
              className="video-card__iframe"
              src={getEmbedUrl(project.videoUrl)}
              title={title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )
        ) : (
          <button
            type="button"
            className="video-card__play"
            onClick={() => setIsPlaying(true)}
            aria-label={`${t('home.videoEditing.playLabel')}: ${title}`}
          >
            {poster && (
              <img
                className="video-card__thumb"
                src={poster}
                alt=""
                loading="lazy"
                decoding="async"
                width="640"
                height="360"
              />
            )}
            <span className="video-card__placeholder-icon">
              <PlayIcon />
            </span>
          </button>
        )}
      </div>
      <div className="video-card__body">
        <h4 className="video-card__title">{title}</h4>
        {project.tools?.length > 0 && (
          <ul className="video-card__tools" aria-label={t('home.videoEditing.toolsLabel')}>
            {project.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        )}
        <p className="video-card__description">{description}</p>
      </div>
    </article>
  );
};

export default VideoProjectCard;
