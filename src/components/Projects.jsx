import { useState, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'NASA Space Apps Challenge',
    subtitle: '2× Hackathon Finalist',
    description: 'Built an innovative geospatial web application using NASA Open APIs for the global hackathon, reaching the finalist stage twice. Involved real-time satellite data visualization and climate analysis.',
    tech: ['React.js', 'Node.js', 'NASA APIs', 'MongoDB', 'Leaflet.js'],
    color: '#00d4ff',
    icon: '🚀',
    badge: 'NASA Finalist',
    links: { live: '#', github: '#' },
    stats: ['2× Finalist', 'Global Scale', 'Open Data'],
  },
  {
    id: 2,
    title: 'Full Stack E-Commerce Platform',
    subtitle: 'MERN Stack Application',
    description: 'Feature-rich e-commerce solution with real-time inventory, Stripe payment integration, JWT authentication, admin dashboard with analytics, and PWA capabilities.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Stripe', 'Docker'],
    color: '#8b5cf6',
    icon: '🛒',
    badge: 'Production Ready',
    links: { live: '#', github: '#' },
    stats: ['Stripe Payments', 'JWT Auth', 'PWA'],
  },
  {
    id: 3,
    title: 'Real-Time Chat Application',
    subtitle: 'WebSocket Architecture',
    description: 'Scalable chat platform with WebSocket connections, room management, file sharing, end-to-end encryption indicators, and presence detection for 100+ concurrent users.',
    tech: ['React.js', 'Socket.io', 'Node.js', 'Redis', 'PostgreSQL'],
    color: '#f472b6',
    icon: '💬',
    badge: 'Live Demo',
    links: { live: '#', github: '#' },
    stats: ['WebSockets', 'Redis Cache', '100+ Users'],
  },
  {
    id: 4,
    title: 'Cloud DevOps Pipeline',
    subtitle: 'AWS + Kubernetes',
    description: 'Containerized microservices architecture deployed on AWS EKS with Kubernetes orchestration, automated CI/CD pipelines, monitoring with Prometheus and Grafana dashboards.',
    tech: ['Docker', 'Kubernetes', 'AWS EKS', 'Terraform', 'GitHub Actions'],
    color: '#00ff88',
    icon: '☁',
    badge: 'Enterprise',
    links: { live: '#', github: '#' },
    stats: ['Kubernetes', 'Auto-scaling', 'CI/CD'],
  },
  {
    id: 5,
    title: 'AI-Powered Analytics Dashboard',
    subtitle: 'Data Visualization Platform',
    description: 'Interactive analytics dashboard with AI-powered insights using Python ML models, real-time data streams, custom chart library, and natural language query interface.',
    tech: ['React.js', 'Python', 'FastAPI', 'PostgreSQL', 'D3.js', 'OpenAI API'],
    color: '#fbbf24',
    icon: '📊',
    badge: 'AI Powered',
    links: { live: '#', github: '#' },
    stats: ['ML Insights', 'Real-time', 'NLP Query'],
  },
  {
    id: 6,
    title: 'Microservices API Gateway',
    subtitle: 'Backend Architecture',
    description: 'Production-grade API gateway with rate limiting, service discovery, load balancing, JWT auth middleware, request caching, and comprehensive logging and alerting.',
    tech: ['Node.js', 'Express.js', 'Redis', 'MongoDB', 'Docker', 'NGINX'],
    color: '#fb7185',
    icon: '⚡',
    badge: 'Architecture',
    links: { live: '#', github: '#' },
    stats: ['Rate Limiting', 'Load Balancing', 'Caching'],
  },
];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientY - rect.top - rect.height / 2) / rect.height * -12;
    const y = (e.clientX - rect.left - rect.width / 2) / rect.width * 12;
    setRotation({ x, y });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setRotation({ x: 0, y: 0 }); }}
        data-cursor
        style={{
          background: 'var(--bg-card)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${hovered ? project.color + '44' : 'rgba(0,212,255,0.08)'}`,
          borderRadius: 20,
          padding: '1.75rem',
          transform: hovered
            ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) translateY(-8px)`
            : 'rotateX(0) rotateY(0) translateY(0)',
          transition: 'transform 0.15s ease, border-color 0.3s, box-shadow 0.3s',
          boxShadow: hovered ? `0 20px 60px ${project.color}22, 0 0 30px ${project.color}11` : 'none',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
          <div style={{
            width: 52,
            height: 52,
            background: `${project.color}14`,
            border: `1px solid ${project.color}33`,
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
          }}>
            {project.icon}
          </div>
          <span style={{
            background: `${project.color}14`,
            border: `1px solid ${project.color}30`,
            borderRadius: 20,
            padding: '0.2rem 0.7rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            color: project.color,
            letterSpacing: '0.05em',
          }}>{project.badge}</span>
        </div>

        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.15rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: '0.3rem',
        }}>{project.title}</h3>

        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          color: project.color,
          marginBottom: '0.75rem',
          letterSpacing: '0.05em',
        }}>{project.subtitle}</p>

        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
          flex: 1,
          marginBottom: '1.25rem',
        }}>{project.description}</p>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
          {project.stats.map(stat => (
            <span key={stat} style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 6,
              padding: '0.2rem 0.6rem',
            }}>{stat}</span>
          ))}
        </div>

        {/* Tech stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
          {project.tech.map(t => (
            <span key={t} style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: project.color,
              background: `${project.color}0d`,
              border: `1px solid ${project.color}22`,
              borderRadius: 6,
              padding: '0.2rem 0.55rem',
            }}>{t}</span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <a href={project.links.github} data-cursor style={{
            flex: 1,
            textAlign: 'center',
            padding: '0.5rem',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 10,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.color = project.color; e.currentTarget.style.borderColor = project.color + '44'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
          >GitHub ↗</a>
          <a href={project.links.live} data-cursor style={{
            flex: 1,
            textAlign: 'center',
            padding: '0.5rem',
            background: `${project.color}14`,
            border: `1px solid ${project.color}33`,
            borderRadius: 10,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: project.color,
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = project.color + '22'; }}
            onMouseLeave={e => { e.currentTarget.style.background = project.color + '14'; }}
          >Live Demo ↗</a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="projects" style={{ padding: '8rem 0', position: 'relative', zIndex: 2 }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label">Portfolio</div>
          <h2 className="section-title">Featured Projects</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', maxWidth: 520, margin: '1rem auto 0' }}>
            Real-world applications built with modern tech stacks. Hover cards for an interactive 3D preview effect.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
