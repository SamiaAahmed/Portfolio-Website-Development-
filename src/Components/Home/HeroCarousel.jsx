import { useEffect, useRef, useState } from 'react';
import Cover from '../Comman/Cover';
import { reducedMotion } from '../../lib/motion';
import './HeroCarousel.css';

// 3D project carousel. The parent owns `index` so the big title and the buttons can follow it.
export default function HeroCarousel({ projects, index, onChange }) {
  const stageRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const count = projects.length;
  const current = index % count;

  // autoplay: next project every 5 seconds, paused while the mouse is over the carousel
  useEffect(() => {
    if (paused || count < 2 || reducedMotion()) return;
    const t = setTimeout(() => onChange((current + 1) % count), 5000);
    return () => clearTimeout(t);
  }, [paused, count, current, onChange]);

  // 3D tilt on the centre card
  const onMove = (e) => {
    const s = stageRef.current;
    const r = s.getBoundingClientRect();
    s.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 16);
    s.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 12);
    setPaused(true);
  };
  const onLeave = () => {
    stageRef.current.style.setProperty('--ry', 0);
    stageRef.current.style.setProperty('--rx', 0);
    setPaused(false);
  };

  return (
    <div ref={stageRef} className="hero_stage" onPointerMove={onMove} onPointerLeave={onLeave}>
      {projects.map((p, j) => {
        let o = (((j - current) % count) + count) % count;
        if (o > count / 2) o -= count;
        return (
          <button
            key={p.id}
            type="button"
            className="hero_card"
            data-o={Math.abs(o) > 1 ? 'x' : o}
            tabIndex={Math.abs(o) > 1 ? -1 : 0}
            aria-label={`Show ${p.title}`}
            onClick={() => onChange(j)}
          >
            <Cover project={p} />
          </button>
        );
      })}
    </div>
  );
}