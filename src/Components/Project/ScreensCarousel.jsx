import { useState } from 'react';
import ArrowButton from '../Comman/ArrowButton';
import './ScreensCarousel.css';

const pad = (n) => String(n).padStart(2, '0');

export default function ScreensCarousel({ images, title }) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const current = index % count;
  const go = (i) => setIndex(((i % count) + count) % count);

  const main = images[current];
  const before = count > 2 ? images[(current - 1 + count) % count] : null;
  const after = count > 1 ? images[(current + 1) % count] : null;
  const caption = main.caption || main.alt;

  return (
    <section className="scr" aria-label="Project screens">
      <div className="scr_head">
        <h2 className="scr_title">Screens</h2>
        {count > 1 && (
          <div className="scr_controls">
            <span className="scr_count">
              {pad(current + 1)} / {pad(count)}
            </span>
            <ArrowButton direction="prev" label="Previous screen" onClick={() => go(current - 1)} />
            <ArrowButton direction="next" label="Next screen" onClick={() => go(current + 1)} />
          </div>
        )}
      </div>

      <div className={`scr_stage${count === 1 ? ' scr_stage--solo' : ''}`}>
        {count > 1 &&
          (before ? (
            <button type="button" className="scr_side" onClick={() => go(current - 1)} aria-label="Show previous screen">
              <img src={before.url} alt="" loading="lazy" />
            </button>
          ) : (
            <span />
          ))}

        <figure className="scr_main">
          <img key={main.id} src={main.url} alt={main.alt || `${title} screen ${current + 1}`} />
        </figure>

        {count > 1 && (
          <button type="button" className="scr_side" onClick={() => go(current + 1)} aria-label="Show next screen">
            <img src={after.url} alt="" loading="lazy" />
          </button>
        )}
      </div>

      <div className="scr_foot">
        <p className="scr_caption">{caption}</p>
        {count > 1 && (
          <div className="scr_dots">
            {images.map((img, i) => (
              <button
                key={img.id}
                type="button"
                className={`scr_dot${i === current ? ' scr_dot--on' : ''}`}
                onClick={() => go(i)}
                aria-label={`Show screen ${i + 1}`}
                aria-current={i === current}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}