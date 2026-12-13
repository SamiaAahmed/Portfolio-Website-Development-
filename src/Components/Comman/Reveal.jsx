import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../../lib/motion';
import './Reveal.css';

export default function Reveal({ delay = 0, className = '', children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => reducedMotion());

  useEffect(() => {
    if (shown) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [shown]);

  return (
    <div ref={ref} className={`reveal${shown ? ' reveal--in' : ''} ${className}`} style={{ '--d': `${delay}ms` }}>
      {children}
    </div>
  );
}