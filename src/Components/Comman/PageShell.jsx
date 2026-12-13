import { useEffect, useRef } from 'react';
import { reducedMotion } from '../../lib/motion';
import Headline from '../Home/Headline';
import './PageShell.css';

export default function PageShell({ label, title, intro, actions, tuck = false, children }) {
  const rootRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    let raf = 0;

    const onMove = (e) => {
      const { clientX, clientY } = e;
      const r = root.getBoundingClientRect();
      root.style.setProperty('--mx', `${clientX - r.left}px`);
      root.style.setProperty('--my', `${clientY - r.top}px`);
      if (reducedMotion() || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!titleRef.current) return;
        titleRef.current.querySelectorAll('.lt').forEach((l) => {
          const b = l.getBoundingClientRect();
          const d = Math.hypot(clientX - (b.left + b.width / 2), clientY - (b.top + b.height / 2));
          l.style.setProperty('--k', Math.max(0, 1 - d / 130).toFixed(2));
        });
      });
    };

    const onLeave = () => {
      if (!titleRef.current) return;
      titleRef.current.querySelectorAll('.lt').forEach((l) => l.style.setProperty('--k', 0));
    };

    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    return () => {
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <main ref={rootRef} className={`shell${tuck ? ' shell--tuck' : ''}`}>
      <header className="shell_top">
        <p className="shell_eyebrow">
          Samia · <span className="shell_role">{label}</span> · Portfolio 2026
        </p>
        <Headline text={title} titleRef={titleRef} />
        {intro && <div className="shell_intro">{intro}</div>}
        {actions && <div className="shell_actions">{actions}</div>}
      </header>
      {children}
    </main>
  );
}