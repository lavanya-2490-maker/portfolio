import { useEffect, useState } from 'react';
import { FileText, X } from 'lucide-react';
import About from './components/About';
import BackgroundEffects from './components/BackgroundEffects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Education from './components/Education';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { personalInfo } from './data/portfolioData';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setResumeModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleResumeClick = async () => {
    try {
      const response = await fetch(personalInfo.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = personalInfo.resumeUrl;
        link.download = personalInfo.resumeFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fall back to showing placement instructions when no PDF is present yet
    }
    setResumeModalOpen(true);
  };

  return (
    <>
      <BackgroundEffects />
      <div className="app-shell">
        <Navbar onResumeClick={handleResumeClick} />
        <main>
          <Hero onResumeClick={handleResumeClick} />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>

      {resumeModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={() => setResumeModalOpen(false)}
        >
          <div className="modal-panel modal-panel--compact" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close resume instructions"
              onClick={() => setResumeModalOpen(false)}
            >
              <X size={20} />
            </button>

            <div className="section-eyebrow" style={{ marginBottom: '0.85rem' }}>
              <FileText size={14} />
              Resume Setup
            </div>
            <h3 id="resume-modal-title" className="modal-title">
              Attach Your Resume PDF
            </h3>
            <p className="modal-desc">
              No fake resume is generated. To activate one-click downloading, place your actual PDF file in:
            </p>
            <div className="modal-note">
              <code>public/resume/Lavanya_Rachabattuni_Resume.pdf</code>
            </div>
            <p className="modal-desc" style={{ fontSize: '0.9rem' }}>
              Once placed there, clicking <strong>Download Resume</strong> will automatically download your PDF.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setResumeModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
