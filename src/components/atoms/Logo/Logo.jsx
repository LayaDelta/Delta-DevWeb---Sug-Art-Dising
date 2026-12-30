import './Logo.css';

const Logo = ({ title, subtitle, imglogo, className = '' }) => {
  return (
    <div className={`logo-container ${className}`.trim()}>
      <img src={imglogo} alt="" width="48" height="48" decoding="async" />
      <div className="logo-text">
        <span className="logo-title">{title}</span>
        <span className="logo-subtitle">{subtitle}</span>
      </div>
    </div>
  );
};

export default Logo;
