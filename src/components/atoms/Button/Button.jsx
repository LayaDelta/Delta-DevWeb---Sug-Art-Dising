import './Button.css';

const Button = ({ type = 'button', variant = 'primary', children, onClick, className = '', disabled = false }) => {
  return (
    <button
      type={type}
      className={`custom-button custom-button--${variant} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
