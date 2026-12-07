import { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">{personalInfo.name}</span>
          <p className="footer__credit">Designed and Developed by Lavanya Rachabattuni</p>
        </div>

        <div className="footer__socials">
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-btn"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-btn"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
        </div>
      </div>

      {showTop && (
        <button
          type="button"
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </footer>
  );
}
