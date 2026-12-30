import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import Container from '../../atoms/Container/Container';
import Icon from '../../atoms/Icon/Icon';
import Paragraph from '../../atoms/Paragraph/Paragraph';
import Title from '../../atoms/Title/Title';
import { assetUrl } from '../../../utils/asset';
import './SkillItem.css';

const SkillItem = ({ name, icon, description, level, isVisible }) => {
  const { t } = useTranslation();
  return (
    <Container className={`skill-item ${isVisible ? 'visible' : ''}`}>
      <div className="skill-item-header">
        <Icon src={assetUrl(icon)} alt="" />
        <div className="skill-item-info">
          <Title as="h4" text={name} />
          <Paragraph text={t(`home.skills.descriptions.${name}`, description)} />
        </div>
      </div>
      <span className={`skill-level skill-level--${level}`}>
        {t(`home.skills.levels.${level}`)}
      </span>
    </Container>
  );
};

export default memo(SkillItem);
