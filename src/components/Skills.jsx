/**
 * Skills Section — Neon progress bars with category cards
 */
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useInView } from '../hooks/useInView';
import { skills } from '../utils/data';
import './Skills.css';

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, once: true });
  const contentRef = useRef(null);

  useEffect(() => {
    if (!inView || !contentRef.current) return;

    gsap.fromTo(contentRef.current.querySelectorAll('.skills-anim'),
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
    );

    // Animate bars
    setTimeout(() => {
      contentRef.current.querySelectorAll('.skill-bar-fill').forEach((bar) => {
        gsap.fromTo(bar,
          { width: '0%' },
          { width: `${bar.dataset.level}%`, duration: 1.4, ease: 'power2.out' }
        );
      });
    }, 400);
  }, [inView]);

  return (
    <section className="skills section" id="skills" ref={ref}>
      <div className="container" ref={contentRef}>
        <div className="skills-header skills-anim">
          <span className="section-label">Skills & Expertise</span>
          <h2 className="section-title">Technical Arsenal</h2>
          <p className="section-subtitle">
            Technologies I wield to craft immersive digital experiences.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((cat, idx) => (
            <div className="skills-cat glass-card skills-anim" key={idx}>
              {/* Category header */}
              <div className="skills-cat-head">
                <div className="skills-cat-icon" style={{ borderColor: cat.color + '30', color: cat.color }}>
                  {cat.icon}
                </div>
                <h3 className="skills-cat-title">{cat.category}</h3>
                <div className="skills-cat-line" style={{ background: cat.color }}></div>
              </div>

              {/* Skill items */}
              <div className="skills-list">
                {cat.items.map((skill, i) => (
                  <div className="skill-item" key={i}>
                    <div className="skill-meta">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-pct">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div
                        className="skill-bar-fill"
                        data-level={skill.level}
                        style={{
                          background: `linear-gradient(90deg, ${cat.color}, ${cat.color}88)`,
                          boxShadow: `0 0 12px ${cat.color}40`,
                        }}
                      >
                        <div className="skill-bar-glow"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
