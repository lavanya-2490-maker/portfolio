import {
  ArrowRight,
  Code2,
  Database,
  Download,
  GitBranch,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { useTypingEffect } from '../hooks/useTypingEffect';
import './Hero.css';

const FLOATING_ICONS = [
  { Icon: Terminal, label: 'Python', position: 'top-left', delay: '0s' },
  { Icon: Code2, label: 'Code', position: 'top-right', delay: '0.7s' },
  { Icon: Database, label: 'SQL', position: 'bottom-left', delay: '1.4s' },
  { Icon: GitBranch, label: 'Git', position: 'bottom-right', delay: '2.1s' },
];

export default function Hero({ onResumeClick }) {
  const typedRole = useTypingEffect(personalInfo.roles);

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__status">
            <Sparkles size={14} className="hero__status-icon" />
            <span>{personalInfo.availability}</span>
          </div>

          <p className="hero__greeting">{personalInfo.greeting}</p>
          <h1 className="hero__name">
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <div className="hero__role-line" aria-live="polite">
            <span className="hero__role-prefix">&gt;_</span>
            <span className="hero__role-text">{typedRole}</span>
            <span className="hero__cursor" aria-hidden="true" />
          </div>

          <p className="hero__intro">{personalInfo.heroIntro}</p>

          <div className="hero__cta-group">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowRight size={17} />
            </a>
            <button type="button" className="btn btn-secondary" onClick={onResumeClick}>
              <Download size={17} />
              <span>Download Resume</span>
            </button>
          </div>

          <div className="hero__meta">
            <div className="hero__socials">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-pill"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-pill"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
            </div>
            <span className="hero__location">
              <MapPin size={15} />
              {personalInfo.location}
            </span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__backdrop-glow" aria-hidden="true" />
          <div className="hero__orbit-ring" aria-hidden="true" />

          <div className="hero__portrait-wrapper">
            <div className="hero__portrait-border" aria-hidden="true" />
            <div className="hero__portrait-frame">
              <img
                src={personalInfo.profilePhoto}
                alt={`${personalInfo.name} portrait`}
                className="hero__portrait-img"
              />
            </div>

            {FLOATING_ICONS.map(({ Icon, label, position, delay }) => (
              <div
                key={label}
                className={`hero__float-badge hero__float-badge--${position}`}
                style={{ animationDelay: delay }}
                title={label}
              >
                <Icon size={18} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
