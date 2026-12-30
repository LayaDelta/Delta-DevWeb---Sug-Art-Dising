import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import Container from '../../atoms/Container/Container';
import Icon from '../../atoms/Icon/Icon';
import Title from '../../atoms/Title/Title';
import { assetUrl } from '../../../utils/asset';
import './ToolList.css';

const ToolList = ({ tools, isVisible }) => {
  const { t } = useTranslation();
  return (
    <Container className={`tool-list-container ${isVisible ? 'visible' : ''}`}>
      <Title as="h4" text={t('home.skills.categories.Herramientas', 'Herramientas')} />
      <ul className="tool-list">
        {tools.map((tool) => (
          <li key={tool.name} className="tool-item">
            <Icon src={assetUrl(tool.icon)} alt="" />
            <span>{tool.name}</span>
          </li>
        ))}
      </ul>
    </Container>
  );
};

export default memo(ToolList);
