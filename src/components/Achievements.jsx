import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

const certifications = [
  { name: 'Goldman Sachs Software Engineering', issuer: 'Forage', color: '#00d4ff', icon: '🏦', year: '2024' },
  { name: 'Python Essentials 1', issuer: 'Cisco NetAcad', color: '#8b5cf6', icon: '🐍', year: '2024' },
  { name: 'Introduction to Generative AI', issuer: 'Google Cloud', color: '#f472b6', icon: '🤖', year: '2024' },
  { name: 'Discover Data Analysis', issuer: 'Microsoft', color: '#00ff88', icon: '📊', year: '2024' },
  { name: 'Get Started with Power BI', issuer: 'Microsoft', color: '#fbbf24', icon: '📈', year: '2024' },
];

const stats = [
  { end: 2, suffix: '×', label: 'NASA Hackathon Finals', color: '#00d4ff' },
  { end: 57, suffix: 'K+', label: 'Hackathon Participants', color: '#8b5cf6' },
  { end: 152, suffix: '', label: 'Countries Competed', color: '#f472b6' },
  { end: 10, suffix: '+', label: 'Projects Deployed', color: '#00ff88' },
  { end: 5, suffix: '+', label: 'Certifications Earned', color: '#fbbf24' },
  { end: 3, suffix: '+', label: 'Years of Coding', color: '#fb7185' },
];

function StatCard({ stat, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay }}
      className="glass-card"
      style={{ padding: '1.75rem', textAlign: 'center' }}
    >
      <div style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'clamp(2rem, 4vw, 2.8rem)',
        background: `linear-gradient(135deg, ${stat.color}, ${stat.color}88)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        lineHeight: 1,
        marginBottom: '0.5rem',
      }}>
        {inView ? (
          <CountUp end={stat.end} duration={2.5} delay={delay} suffix={stat.suffix} />
        ) : `0${stat.suffix}`}
      </div>
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.72rem',
        color: 'var(--text-muted)',
        letterSpacing: '0.05em',
      }}>{stat.label}</div>
    </motion.div>
  );
}

export default function Achievements() {
  const { ref: nasaRef, inView: nasaInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: certRef, inView: certInView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <>
      {/* Stats section */}
      <section style={{ padding: '4rem 0', position: 'relative', zIndex: 2 }}>
        <div className="section-container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '1rem',
          }}>
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* NASA Highlight */}
      <section style={{ padding: '6rem 0', position: 'relative', zIndex: 2 }}>
        <div className="section-container">
          <motion.div
            ref={nasaRef}
            initial={{ opacity: 0, y: 40 }}
            animate={nasaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9 }}
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.04) 0%, rgba(139,92,246,0.06) 50%, rgba(244,114,182,0.04) 100%)',
              border: '1px solid rgba(0,212,255,0.15)',
              borderRadius: 24,
              padding: 'clamp(2rem, 5vw, 4rem)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Glow corner accents */}
            <div style={{
              position: 'absolute', top: -40, right: -40,
              width: 200, height: 200,
              background: 'radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%)',
              borderRadius: '50%',
            }} />
            <div style={{
              position: 'absolute', bottom: -40, left: -40,
              width: 200, height: 200,
              background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
              borderRadius: '50%',
            }} />

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'auto 1fr',
              gap: '3rem',
              alignItems: 'center',
              position: 'relative',
            }} className="nasa-grid">
              <div style={{
                width: 120,
                height: 120,
                background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(139,92,246,0.1))',
                border: '1px solid rgba(0,212,255,0.25)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3.5rem',
                animation: 'float 6s ease-in-out infinite',
                boxShadow: '0 0 50px rgba(0,212,255,0.2)',
                flexShrink: 0,
              }}>🚀</div>

              <div>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-blue)',
                  display: 'block',
                  marginBottom: '0.75rem',
                }}>⭐ Pinnacle Achievement</span>

                <h2 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #00d4ff, #8b5cf6, #f472b6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginBottom: '1rem',
                  lineHeight: 1.1,
                }}>2× NASA Space Apps Challenge Finalist</h2>

                <p style={{
                  color: 'var(--text-secondary)',
                  fontSize: 'clamp(0.85rem, 1.5vw, 0.95rem)',
                  lineHeight: 1.7,
                  marginBottom: '1.5rem',
                  maxWidth: 600,
                }}>
                  Competed in the world's largest global hackathon organized by NASA, achieving finalist status twice consecutively. Built innovative geospatial web applications leveraging NASA's open datasets and APIs for climate analysis, satellite imagery visualization, and environmental impact monitoring — from concept to live product in 48 hours.
                </p>

                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                  {[
                    { icon: '🌍', label: '152 Countries' },
                    { icon: '👥', label: '57,000+ Participants' },
                    { icon: '🏆', label: 'Global Finalists' },
                    { icon: '⏱', label: '48-Hour Sprint' },
                  ].map(({ icon, label }) => (
                    <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span>{icon}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 640px) {
            .nasa-grid { grid-template-columns: 1fr !important; text-align: center; }
          }
        `}</style>
      </section>

      {/* Certifications */}
      <section style={{ padding: '4rem 0 8rem', position: 'relative', zIndex: 2 }}>
        <div className="section-container">
          <motion.div
            ref={certRef}
            initial={{ opacity: 0, y: 30 }}
            animate={certInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            style={{ marginBottom: '3rem', textAlign: 'center' }}
          >
            <div className="section-label">Credentials</div>
            <h2 className="section-title">Certifications</h2>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1rem',
          }}>
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                className="glass-card"
                initial={{ opacity: 0, y: 30 }}
                animate={certInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
              >
                <div style={{
                  width: 44,
                  height: 44,
                  background: `${cert.color}12`,
                  border: `1px solid ${cert.color}25`,
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.25rem',
                  flexShrink: 0,
                }}>{cert.icon}</div>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    color: 'var(--text-primary)',
                    marginBottom: '0.25rem',
                    lineHeight: 1.3,
                  }}>{cert.name}</div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      color: cert.color,
                    }}>{cert.issuer}</span>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      color: 'var(--text-muted)',
                    }}>{cert.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
