export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(0,212,255,0.08)',
      padding: '2.5rem 0',
      position: 'relative',
      zIndex: 2,
    }}>
      <div className="section-container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: 28, height: 28,
            background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)',
            borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '0.75rem',
            color: '#000',
          }}>G</div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Gaurav Gaikwad • Pune, India
          </span>
        </div>

        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          Built with React + Three.js + Framer Motion ✦ © 2026
        </span>

        <a href="mailto:gaikwadgaurav173@gmail.com" style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: 'var(--accent-blue)',
          transition: 'opacity 0.2s',
        }}
          onMouseEnter={e => e.target.style.opacity = '0.7'}
          onMouseLeave={e => e.target.style.opacity = '1'}
        >
          gaikwadgaurav173@gmail.com
        </a>
      </div>
    </footer>
  );
}
