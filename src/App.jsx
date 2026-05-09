/**
 * App.jsx — Cinematic Portfolio Experience
 * 
 * - Lenis smooth scrolling
 * - Persistent 3D Canvas (bloom, particles, camera rig)
 * - Custom cursor with trail
 * - Scroll progress + scan-line overlay
 * - Scroll-linked parallax on sections
 */
import { useState, useEffect, useRef, Suspense, lazy, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import LoadingScreen from './components/LoadingScreen';
import Scene3D from './components/Scene3D';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './App.css';

const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  const [loaded, setLoaded] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(null);
  const mainRef = useRef(null);

  // --- Lenis Smooth Scrolling ---
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on('scroll', ({ progress }) => {
      if (scrollProgressRef.current) {
        scrollProgressRef.current.style.height = `${progress * 100}%`;
      }
    });

    return () => lenis.destroy();
  }, []);

  // --- Scroll-linked parallax on sections ---
  useEffect(() => {
    if (!loaded) return;

    const handleScroll = () => {
      const sections = document.querySelectorAll('.section');
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        // How far into viewport (-1 = above, 0 = centered, 1 = below)
        const inView = (rect.top + rect.height / 2 - vh / 2) / vh;
        // Apply subtle translateY parallax to section content
        const inner = section.querySelector('.container');
        if (inner) {
          const y = inView * -15;
          inner.style.transform = `translateY(${y}px)`;
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loaded]);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <CustomCursor mouseRef={mouseRef} />
      <Scene3D />

      <div className="scan-overlay" />

      <div className="scroll-progress">
        <div className="scroll-progress-bar" ref={scrollProgressRef} />
      </div>

      <div className={`app ${loaded ? 'app--visible' : ''}`}>
        <Navbar />
        <main ref={mainRef}>
          <Hero />
          <Suspense fallback={<SectionLoader />}>
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
            <Footer />
          </Suspense>
        </main>
      </div>
    </>
  );
}

function SectionLoader() {
  return (
    <div className="section-loader">
      <div className="section-loader-ring" />
    </div>
  );
}

export default App;
