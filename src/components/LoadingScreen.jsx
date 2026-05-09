/**
 * LoadingScreen — Cinematic 3D loading with orbital animation
 * Features: rotating 3D ring, progress counter, glitch text, smooth exit.
 */
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './LoadingScreen.css';

export default function LoadingScreen({ onComplete }) {
  const containerRef = useRef(null);
  const progressRef = useRef(null);
  const counterRef = useRef(null);
  const textRef = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate text
    gsap.fromTo(textRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'power2.out' }
    );

    // Animate progress
    tl.to({ val: 0 }, {
      val: 100,
      duration: 3,
      ease: 'power2.inOut',
      onUpdate: function () {
        const v = Math.floor(this.targets()[0].val);
        if (counterRef.current) counterRef.current.textContent = String(v).padStart(3, '0');
        if (progressRef.current) progressRef.current.style.width = v + '%';
      },
      onComplete: () => {
        setDone(true);
        // Exit animation
        gsap.to(containerRef.current, {
          opacity: 0,
          scale: 1.05,
          filter: 'blur(10px)',
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete: () => onComplete?.(),
        });
      },
    });
  }, [onComplete]);

  return (
    <div className="loading-screen" ref={containerRef}>
      {/* Background effects */}
      <div className="loading-bg-grid"></div>
      <div className="loading-bg-glow"></div>

      <div className="loading-content">
        {/* Orbital rings */}
        <div className="loading-orb">
          <div className="loading-ring loading-ring-1"></div>
          <div className="loading-ring loading-ring-2"></div>
          <div className="loading-ring loading-ring-3"></div>
          <div className="loading-core">
            <div className="loading-core-inner"></div>
          </div>
        </div>

        {/* Text & Progress */}
        <div className="loading-info" ref={textRef}>
          <div className="loading-label">INITIALIZING EXPERIENCE</div>
          <div className="loading-progress-wrap">
            <div className="loading-progress-track">
              <div className="loading-progress-bar" ref={progressRef}></div>
            </div>
            <span className="loading-counter" ref={counterRef}>000</span>
          </div>
          <div className="loading-sublabel">Preparing 3D environment...</div>
        </div>
      </div>

      {/* Corner decorations (HUD style) */}
      <div className="loading-corner loading-corner-tl"></div>
      <div className="loading-corner loading-corner-tr"></div>
      <div className="loading-corner loading-corner-bl"></div>
      <div className="loading-corner loading-corner-br"></div>
    </div>
  );
}
