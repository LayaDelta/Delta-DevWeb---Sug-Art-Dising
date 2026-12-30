import "./Input.css";

const Input = ({ type = "text", className = "", ...rest }) => {
  return <input type={type} className={`custom-input ${className}`.trim()} {...rest} />;
};

export default Input;
