/**
 * GSAP Animation Utilities
 * Reusable animation configurations and helpers for consistent motion design.
 */
import gsap from 'gsap';

// --- Easing Presets ---
export const EASE = {
  smooth: 'power2.inOut',
  smoothOut: 'power2.out',
  smoothIn: 'power2.in',
  bounce: 'back.out(1.7)',
  elastic: 'elastic.out(1, 0.3)',
  expo: 'expo.out',
  expoInOut: 'expo.inOut',
  cubic: 'power3.out',
};

// --- Fade In From Below ---
export const fadeInUp = (element, delay = 0, duration = 1) => {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration, delay, ease: EASE.cubic }
  );
};

// --- Fade In From Left ---
export const fadeInLeft = (element, delay = 0, duration = 0.8) => {
  return gsap.fromTo(
    element,
    { opacity: 0, x: -60 },
    { opacity: 1, x: 0, duration, delay, ease: EASE.cubic }
  );
};

// --- Fade In From Right ---
export const fadeInRight = (element, delay = 0, duration = 0.8) => {
  return gsap.fromTo(
    element,
    { opacity: 0, x: 60 },
    { opacity: 1, x: 0, duration, delay, ease: EASE.cubic }
  );
};

// --- Scale In ---
export const scaleIn = (element, delay = 0, duration = 0.6) => {
  return gsap.fromTo(
    element,
    { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1, duration, delay, ease: EASE.bounce }
  );
};

// --- Staggered Children Animation ---
export const staggerChildren = (parent, childSelector, delay = 0) => {
  return gsap.fromTo(
    parent.querySelectorAll(childSelector),
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      delay,
      ease: EASE.cubic,
    }
  );
};

// --- Magnetic Hover Effect ---
export const magneticHover = (element, strength = 0.3) => {
  const handleMove = (e) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(element, {
      x: x * strength,
      y: y * strength,
      duration: 0.3,
      ease: EASE.smoothOut,
    });
  };

  const handleLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: EASE.elastic,
    });
  };

  element.addEventListener('mousemove', handleMove);
  element.addEventListener('mouseleave', handleLeave);

  return () => {
    element.removeEventListener('mousemove', handleMove);
    element.removeEventListener('mouseleave', handleLeave);
  };
};

// --- Counter Animation ---
export const animateCounter = (element, target, duration = 2, suffix = '') => {
  const obj = { val: 0 };
  return gsap.to(obj, {
    val: target,
    duration,
    ease: EASE.expoInOut,
    onUpdate: () => {
      element.textContent = Math.floor(obj.val) + suffix;
    },
  });
};

// --- Typewriter Effect ---
export const typewriter = (element, text, speed = 0.05) => {
  element.textContent = '';
  const tl = gsap.timeline();
  text.split('').forEach((char, i) => {
    tl.to(element, {
      duration: speed,
      onComplete: () => {
        element.textContent += char;
      },
    }, i * speed);
  });
  return tl;
};

// --- Progress Bar Animation ---
export const animateProgressBar = (element, targetWidth, delay = 0) => {
  return gsap.fromTo(
    element,
    { width: '0%' },
    {
      width: `${targetWidth}%`,
      duration: 1.2,
      delay,
      ease: EASE.expoInOut,
    }
  );
};
