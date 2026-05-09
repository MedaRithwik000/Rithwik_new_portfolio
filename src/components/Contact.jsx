/**
 * Contact Section — Futuristic terminal-style form
 */
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useInView } from '../hooks/useInView';
import { personalInfo, socialLinks } from '../utils/data';
import './Contact.css';

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, once: true });
  const contentRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!inView || !contentRef.current) return;
    gsap.fromTo(contentRef.current.querySelectorAll('.contact-anim'),
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }
    );
  }, [inView]);

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   setSent(true);
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://formspree.io/f/xovwndak", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(form)
      });

      if (response.ok) {
        setSent(true);
        setForm({ name: "", email: "", message: "" });
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to send message.");
    }
  };

  const socialIcon = (icon) => {
    const props = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 };
    switch (icon) {
      case 'github': return <svg {...props}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>;
      case 'linkedin': return <svg {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>;
      case 'twitter': return <svg {...props}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>;
      case 'email': return <svg {...props}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>;
      case 'phone': return <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
      default: return null;
    }
  };

  return (
    <section className="contact section" id="contact" ref={ref}>
      <div className="contact-glow-bg"></div>
      <div className="container" ref={contentRef}>
        <div className="contact-header contact-anim">
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let's Create Together</h2>
          <p className="section-subtitle">
            Have a project in mind? Let's build something extraordinary.
          </p>
        </div>

        <div className="contact-grid">
          {/* Info side */}
          <div className="contact-info contact-anim">
            <div className="contact-info-card glass-card">
              <h3 className="contact-info-title">Get In Touch</h3>

              <div className="contact-detail">
                <span className="contact-detail-dot" style={{ background: '#8b5cf6' }}></span>
                <div>
                  <span className="contact-detail-lbl">Email</span>
                  <a href={`mailto:${personalInfo.email}`} className="contact-detail-val">{personalInfo.email}</a>
                </div>
              </div>
              {/* <div className="contact-detail">
                <span className="contact-detail-dot" style={{ background: '#22d3ee' }}></span>
                <div>
                  <span className="contact-detail-lbl">Phone</span>
                  <a href={`tel:${personalInfo.phone}`} className="contact-detail-val">{personalInfo.phone}</a>
                </div>
              </div> */}
              <div className="contact-detail">
                <span className="contact-detail-dot" style={{ background: '#f97316' }}></span>
                <div>
                  <span className="contact-detail-lbl">Location</span>
                  <span className="contact-detail-val">{personalInfo.location}</span>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-dot" style={{ background: '#4ade80' }}></span>
                <div>
                  <span className="contact-detail-lbl">Status</span>
                  <span className="contact-detail-val">Open to opportunities</span>
                </div>
              </div>

              <div className="contact-divider"></div>

              <h4 className="contact-social-title">Connect</h4>
              <div className="contact-socials">
                {socialLinks.map((s, i) => (
                  <a
                    key={i}
                    href={s.url}
                    className="contact-social"
                    target={s.icon !== 'email' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                  >
                    {socialIcon(s.icon)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form side */}
          <div className="contact-form-wrap contact-anim">
            {!sent ? (
              <form className="contact-form glass-card" onSubmit={handleSubmit}>
                {/* Terminal-style header */}
                <div className="form-terminal-head">
                  <div className="form-terminal-dots">
                    <span style={{ background: '#ef4444' }}></span>
                    <span style={{ background: '#f59e0b' }}></span>
                    <span style={{ background: '#4ade80' }}></span>
                  </div>
                  <span className="form-terminal-title">message.new()</span>
                </div>

                <div className="form-group">
                  <label htmlFor="c-name" className="form-label">// your_name</label>
                  <input id="c-name" type="text" name="name" className="form-input" placeholder="John Doe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label htmlFor="c-email" className="form-label">// email_address</label>
                  <input id="c-email" type="email" name="email" className="form-input" placeholder="john@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label htmlFor="c-msg" className="form-label">// message_body</label>
                  <textarea id="c-msg" name="message" className="form-input form-textarea" placeholder="Tell me about your project..." rows="5" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
                </div>
                <button type="submit" className="btn-primary contact-submit">
                  <span>Send Transmission</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </form>
            ) : (
              <div className="contact-success glass-card">
                <div className="contact-success-icon">✦</div>
                <h3 className="contact-success-title">Transmission Sent</h3>
                <p className="contact-success-text">Message received. I'll respond within 24 hours.</p>
                <button className="btn-outline" onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }}>
                  Send Another
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
