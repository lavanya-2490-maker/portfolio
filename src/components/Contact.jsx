import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { contactConfig, personalInfo, socialLinks } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

export default function Contact() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setStatus({ type: 'error', message: 'Please fill out your name, email, and message.' });
      return;
    }

    if (contactConfig.formspreeEndpoint) {
      try {
        setSubmitting(true);
        const response = await fetch(contactConfig.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }

        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        });
        setFormState({ name: '', email: '', message: '' });
      } catch {
        setStatus({
          type: 'error',
          message: 'Could not send via form service. Please use the email or LinkedIn link alongside.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Default behavior before a Formspree/Web3Forms key is configured:
    // Opens the visitor's default email app pre-filled with their message.
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:${socialLinks.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: 'success',
      message:
        'Your email app has been opened with a pre-filled message. (Tip: Add a free Formspree endpoint in src/data/portfolioData.js for direct one-click form submissions.)',
    });
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section contact" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Mail size={14} />
            Get In Touch
          </span>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Connect &amp; Collaborate</span>
          </h2>
          <p className="section-subtitle">
            Open to software developer internships, 2027 campus placement opportunities, and technical collaborations.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info glass-card">
            <h3 className="contact__info-title">Direct Channels</h3>
            <p className="contact__info-text">
              Feel free to reach out for software development roles, internship opportunities, or project discussions.
            </p>

            <div className="contact__links">
              <a href={`mailto:${socialLinks.email}`} className="contact__channel">
                <span className="contact__channel-icon">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="contact__channel-label">Email</span>
                  <strong>{socialLinks.email}</strong>
                </div>
              </a>

              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel"
              >
                <span className="contact__channel-icon">
                  <Linkedin size={18} />
                </span>
                <div>
                  <span className="contact__channel-label">LinkedIn</span>
                  <strong>linkedin.com/in/rlavanya2005</strong>
                </div>
                <ExternalLink size={15} className="contact__channel-ext" />
              </a>

              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel"
              >
                <span className="contact__channel-icon">
                  <Github size={18} />
                </span>
                <div>
                  <span className="contact__channel-label">GitHub</span>
                  <strong>github.com/lavanya-2490-maker</strong>
                </div>
                <ExternalLink size={15} className="contact__channel-ext" />
              </a>

              <div className="contact__channel contact__channel--static">
                <span className="contact__channel-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="contact__channel-label">Location</span>
                  <strong>{personalInfo.location}</strong>
                </div>
              </div>
            </div>
          </div>

          <form className="contact__form glass-card" onSubmit={handleSubmit} noValidate>
            <div className="contact__field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="e.g., Recruiter / Hiring Manager"
                value={formState.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@company.com"
                value={formState.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Share details about an internship, job opportunity, or project..."
                value={formState.message}
                onChange={handleChange}
                required
              />
            </div>

            {status.type !== 'idle' && (
              <div className={`contact__status contact__status--${status.type}`} role="status">
                {status.type === 'success' && <CheckCircle2 size={17} />}
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary contact__submit"
              disabled={submitting}
            >
              <Send size={16} />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
