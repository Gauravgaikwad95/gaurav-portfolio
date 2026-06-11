import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const roles = ['Full Stack Developer', 'MERN Stack Engineer', 'Cloud Architect', 'UI/UX Craftsman', 'Open Source Builder'];

function TypewriterText({ texts }) {
  const [display, setDisplay] = useState('');
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    let timeout;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), 65);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), 35);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setTextIdx(i => (i + 1) % texts.length);
    }
    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, textIdx, texts]);

  return (
    <span style={{
      fontFamily: 'var(--font-mono)',
      color: 'var(--accent-blue)',
      fontSize: 'clamp(1rem, 2vw, 1.3rem)',
    }}>
      {display}
      <span style={{
        display: 'inline-block',
        width: 2,
        height: '1.2em',
        background: 'var(--accent-blue)',
        marginLeft: 3,
        animation: 'blink 0.8s step-end infinite',
        verticalAlign: 'middle',
      }} />
    </span>
  );
}

export default function Hero() {
  const glowRef = useRef(null);

  useEffect(() => {
    const onMouse = (e) => {
      if (glowRef.current) {
        glowRef.current.style.left = e.clientX + 'px';
        glowRef.current.style.top = e.clientY + 'px';
      }
    };
    window.addEventListener('mousemove', onMouse);
    return () => window.removeEventListener('mousemove', onMouse);
  }, []);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } }
  };
  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '5rem',
    }}>
      {/* Mouse follow glow */}
      <div ref={glowRef} style={{
        position: 'fixed',
        width: 500,
        height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 70%)',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 1,
        transition: 'left 0.1s, top 0.1s',
      }} />

      <div className="section-container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: '4rem',
          alignItems: 'center',
        }} className="hero-grid">

          {/* Left: Text content */}
          <motion.div variants={container} initial="hidden" animate="show">

            <motion.div variants={item} style={{ marginBottom: '1.25rem' }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--accent-blue)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                <span style={{
                  width: 8, height: 8,
                  background: 'var(--accent-green)',
                  borderRadius: '50%',
                  display: 'inline-block',
                  animation: 'pulse-glow 1.5s ease infinite',
                  boxShadow: '0 0 8px var(--accent-green)',
                }} />
                Available for Full-Time • MNC Roles
              </span>
            </motion.div>

            <motion.h1 variants={item} style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
              fontWeight: 800,
              lineHeight: 1.0,
              marginBottom: '0.5rem',
            }}>
              <span style={{
                display: 'block',
                background: 'linear-gradient(135deg, #f0f4ff 30%, #8899bb 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>Gaurav</span>
              <span style={{
                display: 'block',
                background: 'linear-gradient(135deg, #00d4ff 0%, #8b5cf6 50%, #f472b6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundSize: '200%',
                animation: 'shimmer 4s linear infinite',
              }}>Gaikwad</span>
            </motion.h1>

            <motion.div variants={item} style={{ marginBottom: '1.5rem', height: '2rem' }}>
              <TypewriterText texts={roles} />
            </motion.div>

            <motion.p variants={item} style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              maxWidth: 520,
              marginBottom: '2.5rem',
            }}>
              Crafting scalable web experiences from Pune, India. Full Stack MERN Developer with expertise in cloud architecture, microservices, and performant UIs.
              <span style={{ color: 'var(--accent-blue)', fontWeight: 600 }}> 2× NASA Space Apps Hackathon Finalist.</span>
            </motion.p>

            <motion.div variants={item} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#projects" data-cursor style={{
                background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)',
                color: '#000',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.9rem',
                padding: '0.85rem 2rem',
                borderRadius: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,212,255,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                View Projects →
              </a>
              <a href="https://www.linkedin.com/in/gauravgaikwad97" target="_blank" rel="noreferrer" data-cursor style={{
                background: 'rgba(0,212,255,0.06)',
                border: '1px solid rgba(0,212,255,0.25)',
                color: 'var(--accent-blue)',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '0.9rem',
                padding: '0.85rem 2rem',
                borderRadius: 12,
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,212,255,0.12)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,212,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                LinkedIn ↗
              </a>
            </motion.div>

            {/* Quick stats */}
            <motion.div variants={item} style={{
              display: 'flex', gap: '2rem', marginTop: '3rem', flexWrap: 'wrap',
            }}>
              {[
                { num: '2×', label: 'NASA Finalist' },
                { num: '3+', label: 'Years Learning' },
                { num: '10+', label: 'Projects Built' },
                { num: '5+', label: 'Certifications' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.8rem',
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>{num}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="hero-avatar"
            style={{ position: 'relative', flexShrink: 0 }}
          >
            {/* Rings */}
            {[240, 290, 340].map((size, i) => (
              <div key={i} style={{
                position: 'absolute',
                width: size,
                height: size,
                border: `1px solid rgba(0,212,255,${0.15 - i * 0.04})`,
                borderRadius: '50%',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                animation: `rotate3d ${12 + i * 4}s linear infinite`,
              }} />
            ))}

            {/* Avatar container */}
            <div style={{
              width: 200,
              height: 200,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(139,92,246,0.2))',
              border: '2px solid rgba(0,212,255,0.3)',
              boxShadow: '0 0 60px rgba(0,212,255,0.2), 0 0 120px rgba(139,92,246,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              animation: 'float 6s ease-in-out infinite',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '5rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>GG</div>

              {/* Badge */}
              <div style={{
                position: 'absolute',
                bottom: 10, right: -10,
                background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)',
                borderRadius: 20,
                padding: '0.25rem 0.75rem',
                fontSize: '0.7rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 600,
                color: '#000',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 20px rgba(0,212,255,0.4)',
              }}>🚀 NASA Finalist</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          zIndex: 2,
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.15em' }}>SCROLL</span>
        <div style={{
          width: 1.5,
          height: 40,
          background: 'linear-gradient(to bottom, var(--accent-blue), transparent)',
          animation: 'float 2s ease-in-out infinite',
        }} />
      </motion.div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; text-align: center; }
          .hero-avatar { display: none !important; }
        }
      `}</style>
    </section>
  );
}
