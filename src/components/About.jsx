/**
 * About Section — Holographic bio with animated stats
 */
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useInView } from '../hooks/useInView';
import { personalInfo, achievements } from '../utils/data';
import './About.css';

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.15, once: true });
  const contentRef = useRef(null);

  useEffect(() => {
    if (!inView || !contentRef.current) return;
    const els = contentRef.current.querySelectorAll('.about-anim');
    gsap.fromTo(els,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
    );
    // Animate counters
    contentRef.current.querySelectorAll('.stat-num').forEach((el) => {
      const target = parseInt(el.dataset.target);
      const suffix = el.dataset.target.replace(/\d/g, '');
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 2, delay: 0.5, ease: 'power2.out',
        onUpdate: () => { el.textContent = Math.floor(obj.v) + suffix; },
      });
    });
  }, [inView]);

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="container" ref={contentRef}>
        <div className="about-header about-anim">
          <span className="section-label">About Me</span>
          <h2 className="section-title">The Analyst Behind the Insights</h2>
        </div>

        <div className="about-grid">
          {/* Bio Card */}
          <div className="about-bio glass-card about-anim">
            <div className="about-avatar">
              <div className="about-avatar-ring"></div>
              <div className="about-avatar-inner">
                <span className="about-avatar-icon">👨‍💻</span>
              </div>
              <div className="about-avatar-glow"></div>
            </div>
            <h3 className="about-name">{personalInfo.name}</h3>
            <p className="about-role">{personalInfo.title}</p>
            <div className="about-divider"></div>
            <p className="about-desc">{personalInfo.bio}</p>
            <div className="about-tags">
              {['Data-Driven', 'Problem Solver', 'Stakeholder Management', 'Team Player'].map((t, i) => (
                <span className="about-tag" key={i}>{t}</span>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="about-right">
            {/* Stats */}
            <div className="about-stats about-anim">
              {achievements.map((s, i) => (
                <div className="about-stat glass-card" key={i}>
                  <span className="stat-num" data-target={s.metric}>0</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Info cards */}
            <div className="about-info-list about-anim">
              {[
                { icon: '◉', label: 'Location', value: personalInfo.location },
                { icon: '◈', label: 'Focus', value: 'BA · DA · SDE' },
                { icon: '◇', label: 'Education', value: 'B.Tech in AI & DS' },
                { icon: '◆', label: 'Status', value: 'Open to opportunities' },
              ].map((item, i) => (
                <div className="about-info-card glass-card" key={i}>
                  <span className="about-info-icon" style={{ color: ['#8b5cf6','#22d3ee','#ec4899','#4ade80'][i] }}>{item.icon}</span>
                  <div>
                    <span className="about-info-lbl">{item.label}</span>
                    <span className="about-info-val">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
