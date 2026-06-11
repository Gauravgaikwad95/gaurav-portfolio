import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Tech Lead, Infosys',
    initials: 'PS',
    color: '#00d4ff',
    text: 'Gaurav demonstrated exceptional problem-solving skills during our hackathon collaboration. His ability to architect scalable solutions under pressure is remarkable. The MERN stack application he built had production-grade quality.',
    rating: 5,
  },
  {
    name: 'Rahul Deshmukh',
    role: 'Senior Developer, TCS',
    initials: 'RD',
    color: '#8b5cf6',
    text: 'Working with Gaurav on the NASA Hackathon project was an incredible experience. He has a unique ability to translate complex technical requirements into elegant, performant solutions. A truly gifted full-stack developer.',
    rating: 5,
  },
  {
    name: 'Anjali Patil',
    role: 'Project Manager, Wipro',
    initials: 'AP',
    color: '#f472b6',
    text: 'Gaurav\'s passion for clean code and modern architecture practices sets him apart. He delivered our e-commerce backend ahead of schedule with comprehensive documentation. Would love to work with him again.',
    rating: 5,
  },
  {
    name: 'Vikram Joshi',
    role: 'Co-founder, TechStartup',
    initials: 'VJ',
    color: '#00ff88',
    text: 'We hired Gaurav as a freelance MERN developer and he exceeded all expectations. His knowledge of Docker, AWS, and microservices is impressive for his level of experience. Fast learner, great communicator.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section style={{ padding: '8rem 0', position: 'relative', zIndex: 2 }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label">Social Proof</div>
          <h2 className="section-title">What People Say</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ maxWidth: 780, margin: '0 auto' }}
        >
          {/* Main card */}
          <div style={{ position: 'relative', minHeight: 260, marginBottom: '2rem' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 30, rotateX: -10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -20, rotateX: 5 }}
                transition={{ duration: 0.5 }}
                className="glass-card"
                style={{ padding: '2.5rem' }}
              >
                <div style={{
                  fontSize: '3rem',
                  lineHeight: 1,
                  marginBottom: '1.25rem',
                  background: `linear-gradient(135deg, ${testimonials[active].color}, ${testimonials[active].color}66)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontFamily: 'Georgia, serif',
                }}>"</div>

                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(0.9rem, 1.5vw, 1rem)',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.75,
                  fontStyle: 'italic',
                  marginBottom: '2rem',
                }}>{testimonials[active].text}</p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: 44,
                      height: 44,
                      background: `${testimonials[active].color}18`,
                      border: `1px solid ${testimonials[active].color}33`,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      color: testimonials[active].color,
                    }}>{testimonials[active].initials}</div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.9rem' }}>{testimonials[active].name}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>{testimonials[active].role}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.2rem' }}>
                    {'★★★★★'.split('').map((s, i) => (
                      <span key={i} style={{ color: '#fbbf24', fontSize: '0.9rem' }}>{s}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem' }}>
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                data-cursor
                style={{
                  width: i === active ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  border: 'none',
                  background: i === active ? testimonials[active].color : 'rgba(255,255,255,0.12)',
                  cursor: 'none',
                  transition: 'all 0.3s',
                  boxShadow: i === active ? `0 0 8px ${testimonials[active].color}66` : 'none',
                }}
              />
            ))}
          </div>

          {/* All mini cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.75rem',
            marginTop: '2rem',
          }} className="testimonial-mini-grid">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                data-cursor
                style={{
                  background: i === active ? `${t.color}0d` : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${i === active ? t.color + '33' : 'rgba(255,255,255,0.06)'}`,
                  borderRadius: 12,
                  padding: '0.75rem',
                  cursor: 'none',
                  transition: 'all 0.2s',
                  textAlign: 'left',
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>{t.name}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: t.color }}>{t.initials}</div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
      <style>{`
        @media (max-width: 480px) {
          .testimonial-mini-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
