/**
 * Projects Section — Holographic project cards with filtering
 */
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { projects } from '../utils/data';
import './Projects.css';

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.08, once: true });
  const contentRef = useRef(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  useEffect(() => {
    if (!inView || !contentRef.current) return;
    gsap.fromTo(contentRef.current.querySelectorAll('.proj-anim'),
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
    );
  }, [inView]);

  return (
    <section className="projects section" id="projects" ref={ref}>
      <div className="container" ref={contentRef}>
        <div className="proj-header proj-anim">
          <span className="section-label">Featured Work</span>
          <h2 className="section-title">Projects That Define Me</h2>
          <p className="section-subtitle">
            A curated selection showcasing my craft across different domains.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="proj-filters proj-anim">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`proj-filter ${filter === cat ? 'proj-filter--active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="proj-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                key={p.id}
                className="proj-card glass-card"
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Top accent line */}
                <div className="proj-accent" style={{ background: `linear-gradient(90deg, ${p.color}, ${p.color}44)` }}></div>

                {/* Corner HUD decoration */}
                <div className="proj-hud-tl"></div>
                <div className="proj-hud-br"></div>

                {/* Header */}
                <div className="proj-card-head">
                  <span className="proj-card-cat" style={{ color: p.color, borderColor: p.color + '30' }}>
                    {p.category}
                  </span>
                </div>

                <h3 className="proj-card-title">{p.title}</h3>
                <p className="proj-card-desc">{p.description}</p>

                {/* Tech stack */}
                <div className="proj-tech">
                  {p.technologies.map((t, i) => (
                    <span key={i} className="proj-tech-tag">{t}</span>
                  ))}
                </div>

                {/* Links */}
                <div className="proj-links">
                  <a href={p.liveUrl} className="proj-link" target="_blank" rel="noopener noreferrer">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    Demo
                  </a>
                  <a href={p.githubUrl} className="proj-link" target="_blank" rel="noopener noreferrer">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                    Code
                  </a>
                </div>

                {/* Hover glow */}
                <div className="proj-glow" style={{ background: `radial-gradient(circle at 50% 0%, ${p.color}15, transparent 70%)` }}></div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
