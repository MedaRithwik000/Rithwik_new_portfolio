/**
 * CustomCursor — Animated dot + ring + trail
 * Follows mouse with GSAP for smooth lag effect.
 * Scales on interactive elements. Hidden on mobile.
 */
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './CustomCursor.css';

export default function CustomCursor({ mouseRef }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRefs = useRef([]);
  const trailCount = 6;

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const trails = trailRefs.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Update shared mouse ref for 3D scene
      if (mouseRef?.current !== undefined) {
        mouseRef.current = {
          x: (e.clientX / window.innerWidth) * 2 - 1,
          y: -(e.clientY / window.innerHeight) * 2 + 1,
        };
      }

      // Dot follows immediately
      gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.1, ease: 'power2.out' });
      // Ring follows with lag
      gsap.to(ring, { x: mouseX, y: mouseY, duration: 0.35, ease: 'power3.out' });

      // Update trail with staggered delay
      trails.forEach((trail, i) => {
        if (trail) {
          gsap.to(trail, {
            x: mouseX,
            y: mouseY,
            duration: 0.3 + i * 0.08,
            ease: 'power2.out',
          });
        }
      });
    };

    // Scale on interactive hover
    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = target.closest('a, button, input, textarea, [data-cursor="pointer"], .glass-card');
      if (isInteractive) {
        gsap.to(dot, { scale: 0.5, duration: 0.3, ease: 'back.out(1.7)' });
        gsap.to(ring, { scale: 1.8, opacity: 0.3, duration: 0.3, ease: 'back.out(1.7)' });
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      const isInteractive = target.closest('a, button, input, textarea, [data-cursor="pointer"], .glass-card');
      if (isInteractive) {
        gsap.to(dot, { scale: 1, duration: 0.3, ease: 'back.out(1.7)' });
        gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [mouseRef]);

  return (
    <div className="custom-cursor-wrapper">
      {/* Trail dots */}
      {Array.from({ length: trailCount }).map((_, i) => (
        <div
          key={i}
          className="cursor-trail"
          ref={(el) => (trailRefs.current[i] = el)}
          style={{ opacity: 0.15 - i * 0.02, width: 4 - i * 0.3, height: 4 - i * 0.3 }}
        />
      ))}
      {/* Ring */}
      <div className="cursor-ring" ref={ringRef} />
      {/* Dot */}
      <div className="cursor-dot" ref={dotRef} />
    </div>
  );
}
