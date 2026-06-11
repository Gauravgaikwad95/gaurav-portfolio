import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    let rafId;
    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    animate();

    const onEnter = () => {
      dotRef.current?.classList.add('hovered');
      ringRef.current?.classList.add('hovered');
    };
    const onLeave = () => {
      dotRef.current?.classList.remove('hovered');
      ringRef.current?.classList.remove('hovered');
    };

    document.addEventListener('mousemove', move);
    document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', move);
    };
  }, []);

  return (
    <>
      <style>{`
        .cursor-dot {
          position: fixed;
          top: -4px; left: -4px;
          width: 8px; height: 8px;
          background: #00d4ff;
          border-radius: 50%;
          pointer-events: none;
          z-index: 99999;
          transition: width 0.2s, height 0.2s, top 0.2s, left 0.2s, background 0.2s;
          will-change: transform;
        }
        .cursor-dot.hovered {
          width: 12px; height: 12px;
          top: -6px; left: -6px;
          background: #8b5cf6;
        }
        .cursor-ring {
          position: fixed;
          top: -20px; left: -20px;
          width: 40px; height: 40px;
          border: 1.5px solid rgba(0, 212, 255, 0.5);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99998;
          will-change: transform;
          transition: width 0.3s, height 0.3s, top 0.3s, left 0.3s, border-color 0.3s;
        }
        .cursor-ring.hovered {
          width: 60px; height: 60px;
          top: -30px; left: -30px;
          border-color: rgba(139, 92, 246, 0.6);
        }
      `}</style>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
