import "./Title.css";

const Title = ({ text, as: Tag = "h1", className = "", children }) => {
  return <Tag className={`title ${className}`.trim()}>{children ?? text}</Tag>;
};

export default Title;
