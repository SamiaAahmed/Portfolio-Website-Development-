import { useEffect, useRef, useState } from 'react';
import star from '../../Assets/Images/stickers/star.png';
import think from '../../Assets/Images/stickers/think.png';
import code from '../../Assets/Images/stickers/code.png';
import badge from '../../Assets/Images/stickers/badge.png';
import folder from '../../Assets/Images/stickers/folder.png';
import good from '../../Assets/Images/stickers/good.png';
import windowSticker from '../../Assets/Images/stickers/window.png';
import braces from '../../Assets/Images/stickers/braces.png';
import cursor from '../../Assets/Images/stickers/cursor.png';
import './StickerBoard.css';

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

const START_IN_TRAY = ['good', 'badge', 'braces', 'window'];
const COMPACT = '(max-width: 1399px), (max-height: 700px)';
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

const allInTray = () => Object.fromEntries(STICKERS.map((s) => [s.id, { place: 'tray' }]));

const initialItems = () => {
  if (window.matchMedia(COMPACT).matches) return allInTray();
  return Object.fromEntries(
    STICKERS.map((s) => [s.id, START_IN_TRAY.includes(s.id) ? { place: 'tray' } : { place: 'hero', left: s.left, top: s.top }])
  );
};

function Sticker({ s, pos, dragging, onGrab, setEl }) {
  return (
    <div
      ref={setEl}
      className={`hero_sticker st-${s.id}${dragging ? ' drag' : ''}`}
      style={{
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

function StickerBoard() {
  const [items, setItems] = useState(initialItems);
  const [dragId, setDragId] = useState(null);
  const [hot, setHot] = useState(false);
  const els = useRef({});
  const trayRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia(COMPACT);
    const onChange = (e) => {
      if (e.matches) setItems(allInTray());
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const overTray = (x, y) => {
    const t = trayRef.current.getBoundingClientRect();
    return x >= t.left && x <= t.right && y >= t.top && y <= t.bottom;
  };

  const grab = (e, id) => {
    e.preventDefault();
    const hero = e.currentTarget.closest('.hero');
    const box = hero.getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width;
    const fy = (e.clientY - r.top) / r.height;
    hero.setPointerCapture(e.pointerId);
    setDragId(id);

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
            <div
              key={s.id}
              className={`tray_item${s.src ? '' : ' tray_item--tag'} st-${s.id}`}
              onPointerDown={(e) => grab(e, s.id)}
            >
              {s.src ? <img src={s.src} alt="" draggable="false" /> : <span className="hero_tag">{s.text}</span>}
            </div>
          ))}
          {inTray.length === 0 && <p className="tray_empty">Drop stickers here</p>}
        </div>
      </aside>
    </>
  );
}

export default StickerBoard;