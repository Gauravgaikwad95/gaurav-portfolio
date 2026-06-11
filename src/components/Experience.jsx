import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const timeline = [
  {
    period: 'Jun 2023 – May 2026',
    title: 'Bachelor of Computer Science',
    org: 'Savitribai Phule Pune University',
    type: 'education',
    color: '#00d4ff',
    icon: '🎓',
    description: 'Pursuing B.Sc. in Computer Science with specialization in Full Stack Web Development, Data Structures, Algorithms, and Cloud Computing.',
    highlights: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Database Management', 'Web Development', 'Cloud Computing'],
  },
  {
    period: 'Oct 2024',
    title: '2× NASA Space Apps Challenge Finalist',
    org: 'NASA Global Hackathon',
    type: 'achievement',
    color: '#f472b6',
    icon: '🚀',
    description: 'Selected as finalist in the prestigious NASA International Space Apps Challenge — one of the world\'s largest hackathons with 57,000+ participants from 152 countries.',
    highlights: ['Global Finalist', '57K+ Participants', 'Geospatial Web App', 'Open NASA APIs', '152 Countries'],
  },
  {
    period: '2024',
    title: 'Goldman Sachs Software Engineering',
    org: 'Job Simulation — Forage',
    type: 'certification',
    color: '#8b5cf6',
    icon: '🏦',
    description: 'Completed the Goldman Sachs Software Engineering virtual job simulation, gaining insights into enterprise-grade security practices, code review, and cryptography.',
    highlights: ['Password Security', 'Cryptography', 'Code Review', 'Enterprise Practices'],
  },
  {
    period: '2024',
    title: 'Cloud & AI Certifications',
    org: 'Multiple Platforms',
    type: 'certification',
    color: '#00ff88',
    icon: '☁',
    description: 'Completed certifications in Python Essentials, Introduction to Generative AI, Data Analysis, and Power BI — building a multidisciplinary technical foundation.',
    highlights: ['Python Essentials', 'Generative AI', 'Data Analysis', 'Power BI', 'Cisco NetAcad'],
  },
  {
    period: '2023 – Present',
    title: 'Full Stack MERN Developer',
    org: 'Freelance & Personal Projects',
    type: 'work',
    color: '#fbbf24',
    icon: '💻',
    description: 'Building scalable web applications end-to-end. Delivering MERN stack solutions with focus on performance, security, and modern cloud deployment strategies.',
    highlights: ['MERN Stack', 'REST APIs', 'Docker', 'AWS Deployment', 'Agile/Scrum'],
  },
];

function TimelineItem({ item, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 60px 1fr',
        gap: '1rem',
        marginBottom: '2rem',
        alignItems: 'start',
      }}
      className="timeline-item"
    >
      {/* Left content */}
      <div style={{ textAlign: 'right' }} className={isLeft ? '' : 'timeline-empty'}>
        {isLeft && (
          <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'left' }}>
            <TimelineContent item={item} />
          </div>
        )}
      </div>

      {/* Center dot */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          width: 48, height: 48,
          background: `${item.color}14`,
          border: `2px solid ${item.color}`,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.2rem',
          boxShadow: `0 0 20px ${item.color}33`,
          flexShrink: 0,
          zIndex: 1,
        }}>
          {item.icon}
        </div>
      </div>

      {/* Right content */}
      <div className={!isLeft ? '' : 'timeline-empty'}>
        {!isLeft && (
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <TimelineContent item={item} />
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-item {
            grid-template-columns: 40px 1fr !important;
          }
          .timeline-empty { display: none !important; }
        }
      `}</style>
    </motion.div>
  );
}

function TimelineContent({ item }) {
  return (
    <>
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          color: item.color,
          background: `${item.color}10`,
          border: `1px solid ${item.color}25`,
          borderRadius: 6,
          padding: '0.2rem 0.55rem',
          letterSpacing: '0.05em',
        }}>{item.period}</span>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}>{item.type}</span>
      </div>
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: '1.05rem',
        color: 'var(--text-primary)',
        marginBottom: '0.25rem',
      }}>{item.title}</h3>
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.8rem',
        color: item.color,
        fontWeight: 500,
        marginBottom: '0.75rem',
      }}>{item.org}</p>
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.82rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.6,
        marginBottom: '1rem',
      }}>{item.description}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {item.highlights.map(h => (
          <span key={h} style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            color: 'var(--text-muted)',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 5,
            padding: '0.2rem 0.5rem',
          }}>{h}</span>
        ))}
      </div>
    </>
  );
}

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="experience" style={{ padding: '8rem 0', position: 'relative', zIndex: 2 }}>
      {/* Divider line */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '12rem',
        bottom: '4rem',
        width: 1,
        background: 'linear-gradient(to bottom, transparent, rgba(0,212,255,0.15) 10%, rgba(0,212,255,0.15) 90%, transparent)',
        transform: 'translateX(-50%)',
      }} className="timeline-line" />

      <div className="section-container" style={{ position: 'relative' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <div className="section-label">Journey</div>
          <h2 className="section-title">Experience & Education</h2>
        </motion.div>

        {timeline.map((item, i) => (
          <TimelineItem key={i} item={item} index={i} />
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line { display: none; }
        }
      `}</style>
    </section>
  );
}
