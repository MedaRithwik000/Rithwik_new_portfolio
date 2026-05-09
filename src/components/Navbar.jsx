/**
 * Navbar — Glassmorphism navigation with HUD aesthetics
 */
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { navLinks, personalInfo } from '../utils/data';
import './Navbar.css';

export default function Navbar() {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 3.2, ease: 'power3.out' }
    );
  }, []);

  const goTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav ref={navRef} className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Logo */}
        <a href="#hero" className="navbar-logo" onClick={(e) => goTo(e, '#hero')}>
          <span className="navbar-logo-hex">⬡</span>
          <span className="navbar-logo-name">{personalInfo.firstName}</span>
          <span className="navbar-logo-dot">_</span>
        </a>

        {/* Desktop Nav */}
        <ul className="navbar-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`navbar-link ${active === link.href.replace('#', '') ? 'navbar-link--active' : ''}`}
                onClick={(e) => goTo(e, link.href)}
              >
                <span className="navbar-link-text">{link.label}</span>
                <span className="navbar-link-line"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="#contact" className="btn-primary navbar-cta" onClick={(e) => goTo(e, '#contact')}>
          Let's Talk
        </a>

        {/* Mobile toggle */}
        <button
          className={`navbar-toggle ${mobileOpen ? 'navbar-toggle--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar-mobile ${mobileOpen ? 'navbar-mobile--open' : ''}`}>
        <ul className="navbar-mobile-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="navbar-mobile-link" onClick={(e) => goTo(e, link.href)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
