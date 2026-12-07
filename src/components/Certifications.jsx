import { Award, BadgeCheck, ExternalLink, FileImage, Sparkles, Trophy } from 'lucide-react';
import { achievements, certifications } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Certifications.css';

export default function Certifications() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="certifications" className="section certifications" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Award size={14} />
            Certifications &amp; Achievements
          </span>
          <h2 className="section-title">
            Verified Learning &amp; <span className="gradient-text">Milestones</span>
          </h2>
          <p className="section-subtitle">
            Technical certifications, NPTEL honors, coding platform badges, and competitive rank achievements.
          </p>
        </div>

        <div className="certs__grid">
          {certifications.map((cert) => (
            <article key={cert.id} className="cert-card glass-card">
              <div className="cert-card__top">
                <span className="cert-card__badge">
                  <BadgeCheck size={14} />
                  {cert.badge}
                </span>
                <span className="cert-card__date">{cert.date}</span>
              </div>

              <h3 className="cert-card__title">{cert.title}</h3>
              <p className="cert-card__subtitle">
                {cert.issuer} &bull; {cert.subtitle}
              </p>
              <p className="cert-card__desc">{cert.description}</p>

              {cert.imageUrl && (
                <div className="cert-card__preview">
                  <img src={cert.imageUrl} alt={`${cert.title} certificate`} />
                </div>
              )}

              <div className="cert-card__footer">
                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-card__link"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="cert-card__placeholder" title="Add imageUrl or verificationUrl in src/data/portfolioData.js">
                    <FileImage size={14} />
                    <span>Credential image / link slot ready</span>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="achievements-strip">
          <div className="achievements-strip__header">
            <Trophy size={18} />
            <h3>Academic &amp; Competitive Highlights</h3>
          </div>
          <div className="achievements-strip__grid">
            {achievements.map((item) => (
              <div key={item.title} className="achievement-item glass-card">
                <div className="achievement-item__title">
                  <Sparkles size={15} />
                  <h4>{item.title}</h4>
                </div>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
