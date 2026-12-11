import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import useProjects from '../lib/useProjects';
import useSelectedWork from '../lib/useSelectedWork';
import star from '../Assets/Images/stickers/star.png';
import think from '../Assets/Images/stickers/think.png';
import code from '../Assets/Images/stickers/code.png';
import badge from '../Assets/Images/stickers/badge.png';
import folder from '../Assets/Images/stickers/folder.png';
import good from '../Assets/Images/stickers/good.png';
import windowSticker from '../Assets/Images/stickers/window.png';
import braces from '../Assets/Images/stickers/braces.png';
import cursor from '../Assets/Images/stickers/cursor.png';
import './Home.css';

const ROLES = ['UX/UI', 'Frontend', 'Game maker', 'Photographer'];
const HEADLINE = 'I design it. Then I *build* it.';
const MARQUEE = ['UX/UI', 'Development', 'Game', 'Branding', 'Photography'];
/* Each sticker: where it starts (left/top in %), width in px, how far it drifts with the mouse
   (depth), and its idle motion (spin | float | wobble | pulse) with duration and delay. */
const STICKERS = [
  { id: 'star', src: star, left: 88, top: 12, w: 84, depth: 26, anim: 'spin', dur: 16, delay: 0 },
  { id: 'hi', text: 'Hi!', left: 77, top: 11.5, depth: 40, anim: 'wobble', dur: 3.2, delay: -1 },
  { id: 'react', text: 'React', left: 3, top: 25, depth: 34, anim: 'float', dur: 4.5, delay: -2 },
  { id: 'folder', src: folder, left: 4.5, top: 60, w: 100, depth: 20, anim: 'wobble', dur: 5, delay: -3 },
  { id: 'think', src: think, left: 84.5, top: 67, w: 150, depth: 16, anim: 'float', dur: 6, delay: -1.5 },
  { id: 'good', src: good, left: 23, top: 72, w: 108, depth: 30, anim: 'pulse', dur: 3.6, delay: -2 },
  { id: 'code', src: code, left: 6, top: 28.5, w: 100, depth: 28, anim: 'wobble', dur: 4, delay: -0.5 },
  { id: 'badge', src: badge, left: 89, top: 45, w: 96, depth: 18, anim: 'spin', dur: 22, delay: 0 },
  { id: 'braces', src: braces, left: 83, top: 58, w: 72, depth: 36, anim: 'float', dur: 4.8, delay: -2.5 },
  { id: 'cursor', src: cursor, left: 7.5, top: 67.5, w: 90, depth: 44, anim: 'float', dur: 3.4, delay: -1 },
  { id: 'window', src: windowSticker, left: 66, top: 76, w: 140, depth: 14, anim: 'wobble', dur: 6.5, delay: -4 },
];

const START_IN_TRAY = ['good', 'badge', 'braces', 'window']; // the rest start out on the hero
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Project cover (the thumbnail from Supabase, or a gradient with the title) ---------- */
function Cover({ project }) {
  const [failed, setFailed] = useState(false);
  const showImage = project.image && !failed;
  return (
    <div className="cover" style={{ '--a': project.a, '--b': project.b }}>
      {showImage ? (
        <img
          src={project.image}
          alt=""
          onError={() => {
            console.warn('Thumbnail failed to load:', project.title, project.image);
            setFailed(true);
          }}
        />
      ) : (
        <b>{project.title}</b>
      )}
    </div>
  );
}

/* ---------- Headline: every letter reacts to the mouse ---------- */
function Headline({ titleRef }) {
  return (
    <h1 ref={titleRef} className="hero_title" aria-label={HEADLINE.replace(/\*/g, '')}>
      {HEADLINE.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span className={`hw${word.startsWith('*') ? ' hw--hl' : ''}`} aria-hidden="true">
            <i style={{ '--i': i }}>
              {[...word.replace(/\*/g, '')].map((ch, j) => (
                <span key={j} className="lt">
                  {ch}
                </span>
              ))}
            </i>
          </span>{' '}
        </Fragment>
      ))}
    </h1>
  );
}

/* ---------- One sticker on the hero ---------- */
function Sticker({ s, pos, dragging, onGrab, setEl }) {
  return (
    <div
      ref={setEl}
      className={`hero_sticker st-${s.id}${dragging ? ' drag' : ''}`}
      style={{
        // never let a sticker start under the tray, whatever the screen width
        left: `min(${pos.left}%, calc(100% - (var(--w, 0) * var(--sk, 1) * 1px) - 130px))`,
        top: `${pos.top}%`,
        '--w': s.w,
        '--depth': s.depth,
        '--anim': s.anim,
        '--dur': `${s.dur}s`,
        '--delay': `${s.delay}s`,
      }}
      onPointerDown={(e) => onGrab(e, s.id)}
    >
      <div className="hero_sticker_move">
        <div className="hero_sticker_idle">
          {s.src ? <img src={s.src} alt="" draggable="false" /> : <span className="hero_tag">{s.text}</span>}
        </div>
      </div>
    </div>
  );
}

/* ---------- Stickers on the hero + the tray on the right ----------
   Drag a sticker out of the tray onto the hero, or drag one onto the tray to put it back. */
function StickerBoard() {
  const [items, setItems] = useState(() =>
    Object.fromEntries(
      STICKERS.map((s) => [s.id, START_IN_TRAY.includes(s.id) ? { place: 'tray' } : { place: 'hero', left: s.left, top: s.top }])
    )
  );
  const [dragId, setDragId] = useState(null);
  const [hot, setHot] = useState(false); // true while a sticker is held over the tray
  const els = useRef({});
  const trayRef = useRef(null);

  const overTray = (x, y) => {
    const t = trayRef.current.getBoundingClientRect();
    return x >= t.left && x <= t.right && y >= t.top && y <= t.bottom;
  };

  const grab = (e, id) => {
    e.preventDefault();
    const hero = e.currentTarget.closest('.hero');
    const box = hero.getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width; // where on the sticker you grabbed it
    const fy = (e.clientY - r.top) / r.height;
    hero.setPointerCapture(e.pointerId);
    setDragId(id);

    // picked from the tray: put it on the hero exactly where it was
    if (items[id].place === 'tray') {
      setItems((p) => ({
        ...p,
        [id]: { place: 'hero', left: ((r.left - box.left) / box.width) * 100, top: ((r.top - box.top) / box.height) * 100 },
      }));
    }

    const move = (ev) => {
      const el = els.current[id];
      if (!el) return;
      const rr = el.getBoundingClientRect();
      el.style.left = `${clamp(ev.clientX - box.left - fx * rr.width, 0, box.width - rr.width)}px`;
      el.style.top = `${clamp(ev.clientY - box.top - fy * rr.height, 0, box.height - rr.height)}px`;
      setHot(overTray(ev.clientX, ev.clientY));
    };
    const up = (ev) => {
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerup', up);
      hero.removeEventListener('pointercancel', up);
      setDragId(null);
      setHot(false);
      const el = els.current[id];
      if (overTray(ev.clientX, ev.clientY) || !el) {
        setItems((p) => ({ ...p, [id]: { place: 'tray' } }));
      } else {
        const rr = el.getBoundingClientRect();
        setItems((p) => ({
          ...p,
          [id]: { place: 'hero', left: ((rr.left - box.left) / box.width) * 100, top: ((rr.top - box.top) / box.height) * 100 },
        }));
      }
    };
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerup', up);
    hero.addEventListener('pointercancel', up);
  };

  const inTray = STICKERS.filter((s) => items[s.id].place === 'tray');

  return (
    <>
      {STICKERS.filter((s) => items[s.id].place === 'hero').map((s) => (
        <Sticker
          key={s.id}
          s={s}
          pos={items[s.id]}
          dragging={dragId === s.id}
          onGrab={grab}
          setEl={(el) => (el ? (els.current[s.id] = el) : delete els.current[s.id])}
        />
      ))}

      <aside ref={trayRef} className={`tray${hot ? ' tray--hot' : ''}`} aria-hidden="true">
        <p className="tray_title">
          Stickers <span className="tray_count">{inTray.length}</span>
        </p>
        <div className="tray_list">
          {inTray.map((s) => (
            <div key={s.id} className="tray_item" onPointerDown={(e) => grab(e, s.id)}>
              {s.src ? <img src={s.src} alt="" draggable="false" /> : <span className="hero_tag">{s.text}</span>}
            </div>
          ))}
          {inTray.length === 0 && <p className="tray_empty">Drop stickers here</p>}
        </div>
      </aside>
    </>
  );
}

/* ---------- Number that counts up when it scrolls into view ---------- */
function Counter({ to }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf = 0;
    const run = () => {
      if (reducedMotion()) return setValue(to);
      const start = performance.now();
      const tick = (now) => {
        const k = Math.min((now - start) / 1200, 1);
        setValue(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return <b ref={ref}>{value}</b>;
}

/* ---------- Selected work: filter chips, main project + details, and the next projects ---------- */
const pad = (i) => String(i + 1).padStart(2, '0');

function SelectedWork() {
  const projects = useSelectedWork();
  const [filter, setFilter] = useState('all');
  const [mainId, setMainId] = useState(null);

  const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))];
  const list = (filter === 'all' ? projects : projects.filter((p) => p.category === filter)).slice(0, 4);
  const main = list.find((p) => p.id === mainId) ?? list[0];
  if (!main) return null;
  const tags = [...new Set([main.category, main.type].filter(Boolean))];

  return (
    <div className="sw">
      <h2 className="sw_heading">Selected work</h2>

      <div className="sw_chips" role="group" aria-label="Filter projects">
        {['all', ...categories].map((c) => (
          <button
            key={c}
            type="button"
            className={`sw_chip${filter === c ? ' sw_chip--on' : ''}`}
            aria-pressed={filter === c}
            onClick={() => {
              setFilter(c);
              setMainId(null);
            }}
          >
            {c === 'all' ? 'Selected work' : c}
          </button>
        ))}
      </div>

      <div className="sw_main" key={main.id}>
        <div className="sw_card">
          <Cover project={main} />
          <span className="sw_tab">{pad(list.indexOf(main))}</span>
        </div>

        <div className="sw_info">
          {tags.length > 0 && (
            <div className="sw_tags">
              {tags.map((t) => (
                <span key={t} className="sw_tag">
                  {t}
                </span>
              ))}
            </div>
          )}
          <h3 className="sw_title">{main.title}</h3>
          {main.description && <p className="sw_desc">{main.description}</p>}
          <Link className="btn btn--lime" to={`/projects/${main.slug}`}>
            View project →
          </Link>
        </div>
      </div>

      {list.length > 1 && (
        <div className="sw_minis">
          {list.map((p, i) =>
            p === main ? null : (
              <button key={p.id} type="button" className="sw_mini" onClick={() => setMainId(p.id)} aria-label={`Show ${p.title}`}>
                <span className="sw_card">
                  <Cover project={p} />
                  <span className="sw_tab sw_tab--soft">{pad(i)}</span>
                </span>
                <span className="sw_mini_row">
                  <b>{p.title}</b>
                  {p.category && <span className="sw_tag">{p.category}</span>}
                </span>
                {p.description && <span className="sw_mini_desc">{p.description}</span>}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- Page ---------- */
export default function Home() {
  const { projects, total } = useProjects();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [role, setRole] = useState(0);
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const stageRef = useRef(null);

  const count = projects.length;
  const active = projects[index % count];
  const step = (d) => setIndex((i) => ((i % count) + d + count) % count);

  // carousel autoplay (pauses while the mouse is over it)
  useEffect(() => {
    if (paused || count < 2 || reducedMotion()) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 5000);
    return () => clearInterval(t);
  }, [paused, count]);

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

  // 3D tilt on the centre card
  const onStageMove = (e) => {
    const s = stageRef.current;
    const r = s.getBoundingClientRect();
    s.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 16);
    s.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 12);
    setPaused(true);
  };
  const onStageLeave = () => {
    stageRef.current.style.setProperty('--ry', 0);
    stageRef.current.style.setProperty('--rx', 0);
    setPaused(false);
  };

  const stats = [
    { value: total, label: 'Projects' },
    { value: 6, label: 'Disciplines' },
    { value: 4, label: 'Years of study' },
  ];

  return (
    <div className="home">
      <section className="hero" ref={heroRef}>
        <StickerBoard />

        <div className="hero_sec1">
          <p className="hero_eyebrow">
            Samia · <span key={role} className="hero_role roll">{ROLES[role]}</span> · Portfolio 2026
          </p>
          <Headline titleRef={titleRef} />

          <div
            ref={stageRef}
            className="hero_stage"
            onPointerMove={onStageMove}
            onPointerLeave={onStageLeave}
          >
            {projects.map((p, j) => {
              let o = (((j - index) % count) + count) % count;
              if (o > count / 2) o -= count;
              return (
                <button
                  key={p.id}
                  type="button"
                  className="hero_card"
                  data-o={Math.abs(o) > 1 ? 'x' : o}
                  tabIndex={Math.abs(o) > 1 ? -1 : 0}
                  aria-label={`Show ${p.title}`}
                  onClick={() => setIndex(j)}
                >
                  <Cover project={p} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="hero_sec2">
          <p key={active.id} className="hero_big pop" aria-live="polite">
            {active.title}
          </p>
          <div className="hero_controls">
            <button type="button" className="hero_ar" onClick={() => step(-1)} aria-label="Previous project">
              ←
            </button>
            <button type="button" className="hero_ar" onClick={() => step(1)} aria-label="Next project">
              →
            </button>
            <Link className="btn btn--lime" to="/projects" state={{ projectId: active.id }}>
              View project
            </Link>
          </div>
        </div>
      </section>

      <section className="home_section2">
        <SelectedWork />

        <div className="home_marquee" aria-hidden="true">
          <div className="home_marquee_track">
            {Array.from({ length: 4 }, () => MARQUEE)
              .flat()
              .map((t, i) => (
                <span key={i}>{t}</span>
              ))}
          </div>
        </div>

        <div className="home_stats">
          {stats.map((s) => (
            <div key={s.label}>
              <Counter to={s.value} />
              {s.label}
            </div>
          ))}
        </div>

        <div className="home_cta">
          <h2>
            Let’s make something <span>worth remembering.</span>
          </h2>
          <Link className="btn btn--lime" to="/contact">
            Say hello →
          </Link>
        </div>
      </section>
    </div>
  );
}