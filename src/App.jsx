import { useState, useEffect, Suspense, lazy } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

const ThreeBackground = lazy(() => import('./components/ThreeBackground'));

export default function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <CustomCursor />

      {/* 3D Background - lazy loaded */}
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      {/* Ambient gradient blobs */}
      <div style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: '10%', left: '5%',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute',
          top: '50%', right: '0%',
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%', left: '30%',
          width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(244,114,182,0.04) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
        }} />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
