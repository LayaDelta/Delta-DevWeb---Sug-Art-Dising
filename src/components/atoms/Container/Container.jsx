import "./Container.css";

const Container = ({ children, className = "", ...rest }) => {
  return <div className={`container ${className}`.trim()} {...rest}>{children}</div>;
};

export default Container;
