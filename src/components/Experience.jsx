/**
 * Experience Section — Neon timeline with education & certs
 */
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useInView } from '../hooks/useInView';
import { experience, education, certifications } from '../utils/data';
import './Experience.css';

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.08, once: true });
  const contentRef = useRef(null);

  useEffect(() => {
    if (!inView || !contentRef.current) return;
    gsap.fromTo(contentRef.current.querySelectorAll('.exp-anim'),
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }
    );
    gsap.fromTo('.timeline-line-fill',
      { scaleY: 0 },
      { scaleY: 1, duration: 1.8, delay: 0.3, ease: 'power2.out' }
    );
  }, [inView]);

  return (
    <section className="experience section" id="experience" ref={ref}>
      <div className="container" ref={contentRef}>
        <div className="exp-header exp-anim">
          <span className="section-label">Experience</span>
          <h2 className="section-title">Professional Journey</h2>
          <p className="section-subtitle">
            Building impactful products across diverse environments.
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline">
          <div className="timeline-line">
            <div className="timeline-line-fill"></div>
          </div>

          {experience.map((exp) => (
            <div className="timeline-item exp-anim" key={exp.id}>
              <div className="timeline-dot">
                <div className="timeline-dot-core"></div>
              </div>
              <div className="timeline-card glass-card">
                <div className="timeline-card-head">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <p className="timeline-company">{exp.company}</p>
                  </div>
                  <span className="timeline-period">{exp.period}</span>
                </div>
                <p className="timeline-desc">{exp.description}</p>
                <ul className="timeline-highlights">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="timeline-highlight">
                      <span className="timeline-check">✓</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Education & Certifications row */}
        <div className="exp-extra">
          {/* Education */}
          <div className="exp-extra-card glass-card exp-anim">
            <h3 className="exp-extra-title">
              <span className="exp-extra-icon">🎓</span>
              Education
            </h3>
            {education.map((ed, i) => (
              <div className="exp-edu-item" key={i}>
                <span className="exp-edu-degree">{ed.degree}</span>
                <span className="exp-edu-inst">{ed.institution}</span>
                <span className="exp-edu-period">{ed.period}</span>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="exp-extra-card glass-card exp-anim">
            <h3 className="exp-extra-title">
              <span className="exp-extra-icon">🏆</span>
              Certifications
            </h3>
            <div className="exp-certs">
              {certifications.map((cert, i) => (
                <div className="exp-cert" key={i}>
                  <span className="exp-cert-name">{cert.name}</span>
                  <span className="exp-cert-meta">{cert.issuer} · {cert.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
