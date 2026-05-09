/**
 * Hero Section — Cinematic landing with 3D depth
 * Features: animated name reveal, typewriter tagline, scroll CTA
 */
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { personalInfo } from '../utils/data';
import './Hero.css';

export default function Hero() {
  const sectionRef = useRef(null);
  const nameRef = useRef(null);
  const tagRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const badgeRef = useRef(null);
  const decorRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 3.3 });

    // Status badge
    tl.fromTo(badgeRef.current,
      { opacity: 0, y: 20, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }
    );

    // Name — animate entire h1 as one block (NOT individual chars)
    // background-clip:text breaks when child elements have inline transforms/opacity
    tl.fromTo(nameRef.current,
      { opacity: 0, y: 60, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power4.out' },
      '-=0.2'
    );

    // Title line
    tl.fromTo(tagRef.current,
      { opacity: 0, y: 30, scaleX: 0.8 },
      { opacity: 1, y: 0, scaleX: 1, duration: 0.7, ease: 'power3.out' },
      '-=0.5'
    );

    // Subtitle
    tl.fromTo(subRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    );

    // CTAs
    tl.fromTo(ctaRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
      '-=0.2'
    );

    // Decorative elements
    tl.fromTo(decorRef.current.children,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out' },
      '-=0.5'
    );

    // Scroll indicator
    tl.fromTo('.hero-scroll',
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      '-=0.3'
    );
  }, []);

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero" ref={sectionRef}>
      {/* Gradient overlays for depth */}
      <div className="hero-vignette-top"></div>
      <div className="hero-vignette-bottom"></div>
      <div className="hero-glow"></div>

      <div className="hero-content container">
        {/* Status badge */}
        <div className="hero-badge" ref={badgeRef}>
          <span className="hero-badge-pulse"></span>
          <span className="hero-badge-text">Available for projects</span>
        </div>

        {/* Main heading — rendered as plain text, no individual char spans */}
        <h1 className="hero-name" ref={nameRef}>
          {personalInfo.name}
        </h1>

        {/* Title */}
        <div className="hero-title" ref={tagRef}>
          <span className="hero-title-bracket">&lt;</span>
          <span className="hero-title-text">{personalInfo.title}</span>
          <span className="hero-title-bracket">/&gt;</span>
        </div>

        {/* Tagline */}
        <p className="hero-tagline" ref={subRef}>
          {personalInfo.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta" ref={ctaRef}>
          <button className="btn-primary" onClick={scrollTo('projects')}>
            <span>View Projects</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <button className="btn-outline" onClick={scrollTo('contact')}>
            <span>Get In Touch</span>
          </button>
        </div>
      </div>

      {/* Decorative HUD elements */}
      <div className="hero-decor" ref={decorRef}>
        <div className="hero-decor-line hero-decor-line-l"></div>
        <div className="hero-decor-line hero-decor-line-r"></div>
        <div className="hero-decor-coords">
          <span>X: 00.00</span>
          <span>Y: 00.00</span>
          <span>Z: 08.00</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll">
        <div className="hero-scroll-line"></div>
        <span className="hero-scroll-text">SCROLL</span>
      </div>
    </section>
  );
}
