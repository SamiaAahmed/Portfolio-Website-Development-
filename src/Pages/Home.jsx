import { useEffect, useRef, useState } from 'react';
import useProjects from '../lib/useProjects';
import { reducedMotion } from '../lib/motion';
import Button from '../Components/Comman/Button';
import ArrowButton from '../Components/Comman/ArrowButton';
import Marquee from '../Components/Comman/Marquee';
import Headline from '../Components/Home/Headline';
import HeroCarousel from '../Components/Home/HeroCarousel';
import StickerBoard from '../Components/Home/StickerBoard';
import SelectedWork from '../Components/Home/SelectedWork';
import AboutMe from '../Components/Home/AboutMe';
import './Home.css';

const ROLES = ['UX/UI', 'Frontend', 'Game maker', 'Photographer'];
const HEADLINE = 'I design it. Then I *build* it.';
const MARQUEE = ['UX/UI', 'Development', 'Game', 'Branding', 'Photography'];

export default function Home() {
  const { projects } = useProjects();
  const [index, setIndex] = useState(0);
  const [role, setRole] = useState(0);
  const heroRef = useRef(null);
  const titleRef = useRef(null);

  const count = projects.length;
  const active = projects[index % count];
  const step = (d) => setIndex((i) => ((i % count) + d + count) % count);

  // rotating role in the eyebrow
  useEffect(() => {
    if (reducedMotion()) return;
    const t = setInterval(() => setRole((r) => (r + 1) % ROLES.length), 2200);
    return () => clearInterval(t);
  }, []);

  // spotlight glow, letters that lift toward the mouse, and the stickers' mouse drift
  useEffect(() => {
    const hero = heroRef.current;
    const letters = [...titleRef.current.querySelectorAll('.lt')];
    let raf = 0;

    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--my', `${e.clientY - r.top}px`);
      if (reducedMotion()) return;
      hero.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        letters.forEach((l) => {
          const b = l.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
          l.style.setProperty('--k', Math.max(0, 1 - d / 130).toFixed(2));
        });
      });
    };
    const onLeave = () => {
      letters.forEach((l) => l.style.setProperty('--k', 0));
      hero.style.setProperty('--px', 0);
      hero.style.setProperty('--py', 0);
    };

    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="home">
      <section className="hero" ref={heroRef}>
        <StickerBoard />

        <div className="hero_sec1">
          <p className="hero_eyebrow">
            Samia · <span key={role} className="hero_role roll">{ROLES[role]}</span> · Portfolio 2026
          </p>
          <Headline text={HEADLINE} titleRef={titleRef} />
          <HeroCarousel projects={projects} index={index} onChange={setIndex} />
        </div>

        <div className="hero_sec2">
          <p key={active.id} className="hero_big pop" aria-live="polite">
            {active.title}
          </p>
          <div className="hero_controls">
            <ArrowButton direction="prev" label="Previous project" onClick={() => step(-1)} />
            <ArrowButton direction="next" label="Next project" onClick={() => step(1)} />
            <Button to="/projects" state={{ projectId: active.id }}>
              View project
            </Button>
          </div>
        </div>
      </section>

      <section className="home_section2">
        <SelectedWork />
        <Marquee items={MARQUEE} />
      </section>

      <AboutMe />

      <section className="home_cta">
        <h2>
          Let’s make something <span>worth remembering.</span>
        </h2>
        <Button to="/contact" variant="blue" size="lg">
          Say hello →
        </Button>
      </section>
    </div>
  );
}