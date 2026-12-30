import "./TextArea.css";

const TextArea = ({ rows = 5, className = "", ...rest }) => {
  return <textarea className={`custom-textarea ${className}`.trim()} rows={rows} {...rest} />;
};

export default TextArea;
