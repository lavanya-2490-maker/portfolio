import { Briefcase, Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { timelineItems } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Education.css';

export default function Education() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="education" className="section education" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <GraduationCap size={14} />
            Education &amp; Experience
          </span>
          <h2 className="section-title">
            Academic <span className="gradient-text">Timeline</span> &amp; Growth
          </h2>
          <p className="section-subtitle">
            Building a strong Computer Science &amp; Engineering foundation alongside practical internship experience.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline__line" aria-hidden="true" />

          {timelineItems.map((item, idx) => {
            const isEducation = item.type === 'Education';
            return (
              <article
                key={item.id}
                className="timeline__item"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="timeline__marker" aria-hidden="true">
                  {isEducation ? <GraduationCap size={18} /> : <Briefcase size={18} />}
                </div>

                <div className="timeline__card glass-card">
                  <div className="timeline__meta">
                    <span className="timeline__type">{item.type}</span>
                    <span className="timeline__period">
                      <Calendar size={14} />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="timeline__title">{item.title}</h3>
                  <p className="timeline__org">{item.organization}</p>

                  <p className="timeline__location">
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </p>

                  <ul className="timeline__highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>
                        <CheckCircle2 size={15} />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
