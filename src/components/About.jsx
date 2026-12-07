import { GraduationCap, Sparkles, UserCheck } from 'lucide-react';
import { aboutContent, personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './About.css';

export default function About() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section about" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <UserCheck size={14} />
            About Me
          </span>
          <h2 className="section-title">
            Turning <span className="gradient-text">Curiosity &amp; Code</span> Into Practical Software
          </h2>
          <p className="section-subtitle">{personalInfo.headline}</p>
        </div>

        <div className="about__grid">
          <div className="about__visual-card glass-card">
            <div className="about__photo-frame">
              <img
                src={personalInfo.profilePhoto}
                alt={`${personalInfo.name} - Computer Science Engineering Student`}
                className="about__photo"
              />
            </div>

            <div className="about__badge-row">
              <div className="about__mini-badge">
                <GraduationCap size={16} />
                <div>
                  <span className="about__mini-label">Degree</span>
                  <strong>{personalInfo.degree}</strong>
                </div>
              </div>
              <div className="about__mini-badge">
                <Sparkles size={16} />
                <div>
                  <span className="about__mini-label">Target Class</span>
                  <strong>Graduating {personalInfo.graduationYear}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="about__content">
            <div className="about__story">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index} className="about__paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about__highlights">
              {aboutContent.highlights.map((item) => (
                <div key={item.label} className="about__highlight-card glass-card">
                  <span className="about__highlight-label">{item.label}</span>
                  <strong className="about__highlight-value">{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
