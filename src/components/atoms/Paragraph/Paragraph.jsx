import "./Paragraph.css";

const Paragraph = ({ text, children, className = "" }) => {
  return <p className={`paragraph ${className}`.trim()}>{children ?? text}</p>;
};

export default Paragraph;
