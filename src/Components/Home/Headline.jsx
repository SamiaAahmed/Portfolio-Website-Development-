import { Fragment } from 'react';
import './Headline.css';

// Hero headline. Wrap a word in *stars* to highlight it. Every letter reacts to the mouse (see Home.jsx).
export default function Headline({ text, titleRef }) {
  return (
    <h1 ref={titleRef} className="hero_title" aria-label={text.replace(/\*/g, '')}>
      {text.split(' ').map((word, i) => (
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