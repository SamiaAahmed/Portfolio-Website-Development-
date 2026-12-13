import './Marquee.css';

// Scrolling strip of words. Keep `repeat` even so the loop is seamless.
export default function Marquee({ items, repeat = 4 }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {Array.from({ length: repeat }, () => items)
          .flat()
          .map((text, i) => (
            <span key={i}>{text}</span>
          ))}
      </div>
    </div>
  );
}