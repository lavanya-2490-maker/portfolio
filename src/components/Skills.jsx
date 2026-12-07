import {
  Boxes,
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Laptop,
  Layers,
  Lightbulb,
  Network,
  Palette,
  Server,
  Table2,
  Terminal,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Skills.css';

const ICON_MAP = {
  Boxes,
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Laptop,
  Lightbulb,
  Network,
  Palette,
  Server,
  Table2,
  Terminal,
  Wrench,
};

function SkillIcon({ name, size = 18 }) {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent size={size} />;
}

export default function Skills() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="section skills" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Layers size={14} />
            Technical Skills
          </span>
          <h2 className="section-title">
            Tools &amp; <span className="gradient-text">Core Technologies</span>
          </h2>
          <p className="section-subtitle">
            A structured toolkit spanning programming languages, databases, modern web technologies, and foundational computer science.
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map((category, idx) => (
            <article
              key={category.id}
              className={`skill-card glass-card skill-card--${category.accent}`}
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              <div className="skill-card__header">
                <div className="skill-card__icon">
                  <SkillIcon name={category.iconName} size={22} />
                </div>
                <div>
                  <h3 className="skill-card__title">{category.title}</h3>
                  <p className="skill-card__desc">{category.description}</p>
                </div>
              </div>

              <div className="skill-card__items">
                {category.items.map((skill) => (
                  <div key={skill.name} className="skill-pill">
                    <SkillIcon name={skill.iconName} size={15} />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
