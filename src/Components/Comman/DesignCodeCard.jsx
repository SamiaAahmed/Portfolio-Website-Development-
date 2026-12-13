import { useEffect, useMemo, useRef, useState } from 'react';
import { reducedMotion } from '../../lib/motion';
import './DesignCodeCard.css';

// Turns the data into colour-coded code, e.g. const samia = { role: 'UX/UI designer', ... };
function buildTokens(name, data) {
  const varName = name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'me';
  const entries = Object.entries(data);
  const tokens = [{ kind: 'keyword', text: 'const' }, { text: ` ${varName} = {\n` }];

  entries.forEach(([key, value], i) => {
    tokens.push({ text: `  ${key}: ` });
    if (Array.isArray(value)) {
      tokens.push({ text: '[' });
      value.forEach((v, j) => {
        tokens.push({ kind: 'string', text: `'${v}'` });
        if (j < value.length - 1) tokens.push({ text: ', ' });
      });
      tokens.push({ text: ']' });
    } else if (typeof value === 'boolean') {
      tokens.push({ kind: 'keyword', text: String(value) });
    } else {
      tokens.push({ kind: 'string', text: `'${value}'` });
    }
    tokens.push({ text: i < entries.length - 1 ? ',\n' : '\n' });
  });

  tokens.push({ text: '};' });
  return tokens;
}

// "Design / Code" card: a design canvas that flips to code that types itself.
// Only the data changes: greeting (text in the frame), name (cursor label + variable name), data (the code).
export default function DesignCodeCard({ greeting, name, data }) {
  const [mode, setMode] = useState('design');
  const [auto, setAuto] = useState(true); // flips by itself until the visitor clicks a button
  const [typed, setTyped] = useState(0);
  const rootRef = useRef(null);
  const visible = useRef(false);

  const tokens = useMemo(() => buildTokens(name, data), [name, data]);
  const total = tokens.reduce((n, t) => n + t.text.length, 0);

  // only flip automatically while the card is on screen
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
    });
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || reducedMotion()) return;
    const t = setInterval(() => {
      if (visible.current) setMode((m) => (m === 'design' ? 'code' : 'design'));
    }, 5000);
    return () => clearInterval(t);
  }, [auto]);

  // type the code out each time the Code side opens
  useEffect(() => {
    if (mode !== 'code') return;
    if (reducedMotion()) return setTyped(total);
    setTyped(0);
    const t = setInterval(() => {
      setTyped((n) => {
        if (n >= total) {
          clearInterval(t);
          return n;
        }
        return n + 1;
      });
    }, 35);
    return () => clearInterval(t);
  }, [mode, total]);

  const choose = (m) => {
    setAuto(false);
    setMode(m);
  };

  let left = typed;
  const code = tokens.map((tok, i) => {
    if (left <= 0) return null;
    const part = tok.text.slice(0, left);
    left -= tok.text.length;
    return (
      <span key={i} className={tok.kind ? `dc-${tok.kind}` : undefined}>
        {part}
      </span>
    );
  });

  return (
    <div ref={rootRef} className="dc" data-mode={mode}>
      <div className="dc-toggle" role="group" aria-label="Show design or code">
        <i />
        <button type="button" aria-pressed={mode === 'design'} onClick={() => choose('design')}>
          Design
        </button>
        <button type="button" aria-pressed={mode === 'code'} onClick={() => choose('code')}>
          Code
        </button>
      </div>

      <div className="dc-screen">
        <div className="dc-panel dc-panel--design" aria-hidden={mode !== 'design'}>
          <div className="dc-frame">
            {greeting}
            <u className="dc-handle dc-handle--tl" />
            <u className="dc-handle dc-handle--tr" />
            <u className="dc-handle dc-handle--bl" />
            <u className="dc-handle dc-handle--br" />
          </div>
          <span className="dc-shape dc-shape--dot" />
          <span className="dc-shape dc-shape--square" />
          <span className="dc-shape dc-shape--star">✱</span>
          <div className="dc-cursor">
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 2l7 19 3-8 8-3z" fill="#111" stroke="#fff" strokeWidth="1.5" />
            </svg>
            <span>{name}</span>
          </div>
        </div>

        <div className="dc-panel dc-panel--code" aria-hidden={mode !== 'code'}>
          <pre className="dc-code">
            {code}
            <span className="dc-caret" />
          </pre>
        </div>
      </div>
    </div>
  );
}