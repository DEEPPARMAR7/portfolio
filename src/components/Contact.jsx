import {
  FaArrowRight,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt
} from 'react-icons/fa';
import './Contact.css';

const Contact = () => (
  <section id="contact" className="section contact-container">
    <h2 className="section-title">Say hello</h2>

    <div className="contact-layout">
      <article className="contact-hero">
        <div className="contact-hero-copy">
          <span className="contact-eyebrow">OPEN FOR A CONVERSATION</span>
          <h3>Let’s build something meaningful.</h3>
          <p className="contact-text">
            Have an idea, want to talk about a project, or just want to say hello?
            I’d be happy to hear from you.
          </p>
          <a className="contact-primary-link" href="mailto:Parmardeep5305@gmail.com">
            <span className="contact-primary-icon" aria-hidden="true"><FaEnvelope /></span>
            <span>Send me an email</span>
            <FaArrowRight className="contact-primary-arrow" aria-hidden="true" />
          </a>
        </div>

        <div className="contact-visual" aria-hidden="true">
          <div className="contact-orbit" />
          <div className="contact-envelope">
            <div className="contact-envelope-back" />
            <div className="contact-letter">
              <span className="contact-letter-mark">DP.</span>
              <span className="contact-letter-line" />
              <span className="contact-letter-line contact-letter-line-short" />
              <span className="contact-letter-stamp">HELLO</span>
            </div>
            <div className="contact-envelope-flap" />
            <div className="contact-envelope-front" />
            <div className="contact-envelope-seal"><FaEnvelope /></div>
          </div>
          <div className="contact-floating-note">
            <span className="contact-note-dot" />
            <span>
              <strong>OPEN CHANNEL</strong>
              <small>Say hello anytime</small>
            </span>
          </div>
        </div>
      </article>

      <aside className="contact-card" aria-label="Contact details and social links">
        <div className="contact-card-head">
          <div>
            <span className="contact-card-label">DIRECT CONTACT</span>
            <h3>Reach me here</h3>
          </div>
          <span className="contact-presence"><span /> REACH OUT</span>
        </div>

        <div className="contact-info">
          <a className="contact-item" href="tel:9773462199">
            <span className="contact-item-icon" aria-hidden="true"><FaPhoneAlt /></span>
            <span className="contact-item-copy">
              <small>PHONE</small>
              <strong>9773462199</strong>
            </span>
            <FaArrowRight className="contact-item-arrow" aria-hidden="true" />
          </a>
          <a className="contact-item" href="mailto:Parmardeep5305@gmail.com">
            <span className="contact-item-icon" aria-hidden="true"><FaEnvelope /></span>
            <span className="contact-item-copy">
              <small>EMAIL</small>
              <strong>Parmardeep5305@gmail.com</strong>
            </span>
            <FaArrowRight className="contact-item-arrow" aria-hidden="true" />
          </a>
          <div className="contact-item contact-location">
            <span className="contact-item-icon" aria-hidden="true"><FaMapMarkerAlt /></span>
            <span className="contact-item-copy">
              <small>LOCATION</small>
              <strong>Surat, Gujarat</strong>
            </span>
          </div>
        </div>

        <div className="contact-social-block">
          <span className="contact-card-label">FIND ME ELSEWHERE</span>
          <div className="social-links">
            <a
              className="contact-social-link"
              href="https://github.com/Deepparmar07"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub aria-hidden="true" />
              <span>GitHub</span>
              <FaExternalLinkAlt className="contact-social-external" aria-hidden="true" />
            </a>
            <a
              className="contact-social-link"
              href="https://www.linkedin.com/in/deepparmar7"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin aria-hidden="true" />
              <span>LinkedIn</span>
              <FaExternalLinkAlt className="contact-social-external" aria-hidden="true" />
            </a>
            <a className="contact-social-link" href="/Deep_Parmar_Resume.pdf" download>
              <FaDownload aria-hidden="true" />
              <span>Resume</span>
              <FaArrowRight className="contact-social-external" aria-hidden="true" />
            </a>
          </div>
        </div>
      </aside>
    </div>

    <footer className="contact-footer">
      <span>© {new Date().getFullYear()} Deep Parmar</span>
      <span>Built with React &amp; Vite</span>
    </footer>
  </section>
);

export default Contact;
