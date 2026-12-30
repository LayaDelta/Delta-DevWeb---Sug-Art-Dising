import "./Title.css";

const Title = ({ text, as: Tag = "h1", className = "", children, ...rest }) => {
  return (
    <Tag className={`title ${className}`.trim()} {...rest}>
      {children ?? text}
    </Tag>
  );
};

export default Title;
