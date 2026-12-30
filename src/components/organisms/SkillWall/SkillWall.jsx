import { memo, useEffect, useRef, useState } from 'react';
import Container from '../../atoms/Container/Container';
import Paragraph from '../../atoms/Paragraph/Paragraph';
import Title from '../../atoms/Title/Title';
import SkillCategory from '../../molecules/SkillCategory/SkillCategory';
import './SkillWall.css';

const getInitialVisibility = (skills) => {
  if (typeof window === 'undefined') return {};
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    return Object.fromEntries(skills.map((_, index) => [index, true]));
  }
  return {};
};

const SkillWall = ({ title, text, skills }) => {
  const [visibleCategories, setVisibleCategories] = useState(() => getInitialVisibility(skills));
  const categoryRefs = useRef([]);
  const allVisible = Object.keys(visibleCategories).length === skills.length;

  useEffect(() => {
    if (allVisible) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = entry.target.dataset.index;
            setVisibleCategories((prev) => ({ ...prev, [index]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    categoryRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [allVisible]);

  return (
    <Container className="skill-wall section">
      <Title as="h2" text={title} />
      <Paragraph text={text} className="section-lead" />
      <div className="skills-grid">
        {skills.map((category, index) => (
          <div
            key={category.category || index}
            ref={(el) => { categoryRefs.current[index] = el; }}
            data-index={index}
            className="category-wrapper"
          >
            <SkillCategory
              category={category.category}
              skills={category.skills}
              isVisible={Boolean(visibleCategories[index])}
            />
          </div>
        ))}
      </div>
    </Container>
  );
};

export default memo(SkillWall);
