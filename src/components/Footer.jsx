/**
 * Footer — Minimal with neon accents
 */
import { personalInfo, navLinks, socialLinks } from '../utils/data';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#hero" className="footer-logo">
              <span className="footer-logo-hex">⬡</span>
              <span className="footer-logo-name">{personalInfo.name}</span>
            </a>
            <p className="footer-tag">{personalInfo.title}</p>
          </div>
          <div className="footer-col">
            <h4 className="footer-col-title">Navigate</h4>
            <ul className="footer-links">
              {navLinks.map(l => (
                <li key={l.href}><a href={l.href} className="footer-link">{l.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-col-title">Connect</h4>
            <ul className="footer-links">
              {socialLinks.map((s, i) => (
                <li key={i}><a href={s.url} className="footer-link" target="_blank" rel="noopener noreferrer">{s.name}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">© {year} {personalInfo.name}. Crafted with Love and Passion ❤️</p>
          <button className="footer-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
