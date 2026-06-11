import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const socials = [
  { name: 'LinkedIn', icon: '💼', url: 'https://www.linkedin.com/in/gauravgaikwad97', color: '#0077b5' },
  { name: 'GitHub', icon: '⚡', url: '#', color: '#6e40c9' },
  { name: 'Email', icon: '✉', url: 'mailto:gaikwadgaurav173@gmail.com', color: '#00d4ff' },
  { name: 'Twitter', icon: '𝕏', url: '#', color: '#1da1f2' },
];

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (form.name && form.email && form.message) {
      setSent(true);
      setTimeout(() => setSent(false), 4000);
    }
  };

  const inputStyle = {
    width: '100%',
    background: 'rgba(0,212,255,0.03)',
    border: '1px solid rgba(0,212,255,0.12)',
    borderRadius: 12,
    padding: '0.9rem 1.1rem',
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    color: 'var(--text-primary)',
    outline: 'none',
    transition: 'border-color 0.2s, background 0.2s',
    boxSizing: 'border-box',
  };

  return (
    <section id="contact" style={{ padding: '8rem 0 6rem', position: 'relative', zIndex: 2 }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">Let's Build Together</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', maxWidth: 480, margin: '1rem auto 0', lineHeight: 1.7 }}>
            Open to MNC full-time SDE roles. Let's connect and create something incredible.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.3fr',
          gap: '3rem',
          alignItems: 'start',
        }} className="contact-grid">

          {/* Left: Info + socials */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
                fontWeight: 700,
                marginBottom: '1.5rem',
              }}>Contact Info</h3>

              {[
                { icon: '✉', label: 'Email', value: 'gaikwadgaurav173@gmail.com', href: 'mailto:gaikwadgaurav173@gmail.com' },
                { icon: '📍', label: 'Location', value: 'Pune, Maharashtra, India', href: null },
                { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/gauravgaikwad97', href: 'https://www.linkedin.com/in/gauravgaikwad97' },
              ].map(({ icon, label, value, href }) => (
                <div key={label} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: 36, height: 36,
                    background: 'rgba(0,212,255,0.06)',
                    border: '1px solid rgba(0,212,255,0.15)',
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.9rem',
                    flexShrink: 0,
                  }}>{icon}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.1rem', letterSpacing: '0.1em' }}>{label}</div>
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.82rem',
                        color: 'var(--accent-blue)',
                        wordBreak: 'break-all',
                      }}>{value}</a>
                    ) : (
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {socials.map((social, i) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  style={{
                    width: 50, height: 50,
                    background: `${social.color}0d`,
                    border: `1px solid ${social.color}25`,
                    borderRadius: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                    transition: 'all 0.3s',
                    animation: `float ${4 + i * 0.5}s ease-in-out infinite`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = `${social.color}20`;
                    e.currentTarget.style.borderColor = `${social.color}55`;
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = `0 8px 25px ${social.color}33`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = `${social.color}0d`;
                    e.currentTarget.style.borderColor = `${social.color}25`;
                    e.currentTarget.style.transform = '';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ padding: '2rem' }}
          >
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.15rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
            }}>Send a Message</h3>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem', letterSpacing: '0.1em' }}>NAME</label>
              <input
                style={inputStyle}
                placeholder="Your name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                onFocus={e => { e.target.style.borderColor = 'rgba(0,212,255,0.4)'; e.target.style.background = 'rgba(0,212,255,0.06)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(0,212,255,0.12)'; e.target.style.background = 'rgba(0,212,255,0.03)'; }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem', letterSpacing: '0.1em' }}>EMAIL</label>
              <input
                type="email"
                style={inputStyle}
                placeholder="your@email.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                onFocus={e => { e.target.style.borderColor = 'rgba(0,212,255,0.4)'; e.target.style.background = 'rgba(0,212,255,0.06)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(0,212,255,0.12)'; e.target.style.background = 'rgba(0,212,255,0.03)'; }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem', letterSpacing: '0.1em' }}>MESSAGE</label>
              <textarea
                rows={5}
                style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                placeholder="Tell me about the opportunity..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                onFocus={e => { e.target.style.borderColor = 'rgba(0,212,255,0.4)'; e.target.style.background = 'rgba(0,212,255,0.06)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(0,212,255,0.12)'; e.target.style.background = 'rgba(0,212,255,0.03)'; }}
              />
            </div>

            <motion.button
              onClick={handleSubmit}
              data-cursor
              whileTap={{ scale: 0.97 }}
              style={{
                width: '100%',
                background: sent ? 'linear-gradient(135deg, #00ff88, #00d4ff)' : 'linear-gradient(135deg, #00d4ff, #8b5cf6)',
                color: '#000',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.95rem',
                padding: '0.95rem',
                borderRadius: 12,
                border: 'none',
                cursor: 'none',
                transition: 'all 0.3s',
                boxShadow: '0 4px 20px rgba(0,212,255,0.2)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,212,255,0.35)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,212,255,0.2)'; }}
            >
              {sent ? '✓ Message Sent!' : 'Send Message →'}
            </motion.button>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
