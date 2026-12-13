import { useEffect, useState } from 'react';
import { reducedMotion } from '../../lib/motion';
import './Loader.css';

const WORD = 'SAMIA';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('load');
  const [gone, setGone] = useState(false);
  const done = progress >= 100;

  useEffect(() => {
    if (phase !== 'load') return;
    const fast = reducedMotion();
    const t = setInterval(() => {
      setProgress((p) => Math.min(100, p + (fast ? 25 : 1.5 + Math.random() * 2.5)));
    }, 40);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (!done) return;
    const step = reducedMotion() ? 0.5 : 1;
    const timers = [
      setTimeout(() => setPhase('band'), 250 * step),
      setTimeout(() => setPhase('open'), 1100 * step),
      setTimeout(() => setPhase('leave'), 2000 * step),
      setTimeout(() => setGone(true), 2950 * step),
    ];
    return () => timers.forEach(clearTimeout);
  }, [done]);

  useEffect(() => {
    if (gone) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [gone]);

  if (gone) return null;

  return (
    <div className={`ld ld--${phase}`} role="status" aria-label="Loading portfolio" style={{ '--p': progress }}>
      <div className="ld_bg" />

      <p className="ld_word" aria-hidden="true">
        {[...WORD].map((ch, i) => (
          <span key={i} className="ld_ch">
            <i style={{ '--i': i }}>{ch}</i>
          </span>
        ))}
      </p>

      <div className="ld_mid" aria-hidden="true">
        <span className="ld_count">{String(Math.round(progress)).padStart(2, '0')}%</span>
        <span className="ld_tag">Portfolio 2026</span>
      </div>
      <div className="ld_line" aria-hidden="true">
        <i />
      </div>

      <div className="ld_foot" aria-hidden="true">
        <span>Getting my work ready for you.</span>
        <span className="ld_dots">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} className={progress > i * 20 + 10 ? 'on' : ''} />
          ))}
        </span>
      </div>
    </div>
  );
}