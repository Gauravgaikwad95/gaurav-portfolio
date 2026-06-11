import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const skillGroups = [
  {
    title: 'Frontend',
    icon: '◈',
    color: '#00d4ff',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'JavaScript (ES2024)', level: 90 },
      { name: 'HTML5 & CSS3', level: 95 },
      { name: 'TypeScript', level: 72 },
    ],
  },
  {
    title: 'Backend',
    icon: '◇',
    color: '#8b5cf6',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 87 },
      { name: 'REST APIs', level: 90 },
      { name: 'GraphQL', level: 70 },
    ],
  },
  {
    title: 'Databases',
    icon: '○',
    color: '#f472b6',
    skills: [
      { name: 'MongoDB', level: 88 },
      { name: 'PostgreSQL', level: 78 },
      { name: 'MySQL', level: 80 },
    ],
  },
  {
    title: 'DevOps & Cloud',
    icon: '△',
    color: '#00ff88',
    skills: [
      { name: 'Docker', level: 75 },
      { name: 'Kubernetes', level: 65 },
      { name: 'AWS / Azure', level: 70 },
      { name: 'CI/CD', level: 72 },
    ],
  },
];

const techBadges = [
  'React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript',
  'TypeScript', 'PostgreSQL', 'Docker', 'AWS', 'Git', 'GitHub',
  'REST API', 'GraphQL', 'Microservices', 'Redis', 'Kubernetes',
  'CI/CD', 'Web Security', 'Tailwind CSS', 'Java', 'Python'
];

function SkillBar({ name, level, color, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} style={{ marginBottom: '1.1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{name}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color, opacity: 0.8 }}>{level}%</span>
      </div>
      <div style={{
        height: 4,
        background: 'rgba(255,255,255,0.06)',
        borderRadius: 2,
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            borderRadius: 2,
            boxShadow: `0 0 8px ${color}44`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" style={{ padding: '8rem 0', position: 'relative', zIndex: 2 }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label">Technical Expertise</div>
          <h2 className="section-title">Skills & Technologies</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', maxWidth: 500, margin: '1rem auto 0' }}>
            Full-stack capabilities built through hands-on projects, hackathons, and continuous learning.
          </p>
        </motion.div>

        {/* Skill groups */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem',
        }}>
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              className="glass-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: gi * 0.1 }}
              style={{ padding: '1.75rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
                <span style={{ color: group.color, fontSize: '1.3rem' }}>{group.icon}</span>
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: 'var(--text-primary)',
                }}>{group.title}</span>
              </div>
              {group.skills.map((skill, si) => (
                <SkillBar key={skill.name} {...skill} color={group.color} delay={gi * 0.1 + si * 0.08} />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech badge cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ textAlign: 'center' }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center' }}>
            {techBadges.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.03 }}
                data-cursor
                style={{
                  background: 'rgba(0,212,255,0.04)',
                  border: '1px solid rgba(0,212,255,0.12)',
                  borderRadius: 8,
                  padding: '0.4rem 0.9rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  transition: 'all 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(0,212,255,0.4)';
                  e.currentTarget.style.color = 'var(--accent-blue)';
                  e.currentTarget.style.background = 'rgba(0,212,255,0.08)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(0,212,255,0.12)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.background = 'rgba(0,212,255,0.04)';
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
