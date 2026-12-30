import { createElement } from 'react';
import './Title.css';

const Title = ({ text, as: Tag = 'h1', className = '', children, ...rest }) => {
  return createElement(Tag, { className: `title ${className}`.trim(), ...rest }, children ?? text);
};

export default Title;
