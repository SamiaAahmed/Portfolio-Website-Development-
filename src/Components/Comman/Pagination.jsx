import './Pagination.css';

const windowed = (current, total) => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const wanted = new Set([1, total, current - 1, current, current + 1]);
  const nums = [...wanted].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push(`gap-${n}`);
    out.push(n);
  });
  return out;
};

export default function Pagination({ page, pages, onChange }) {
  if (pages < 2) return null;

  return (
    <nav className="pg" aria-label="Pagination">
      <button type="button" className="pg_btn" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page">
        ←
      </button>

      <ul className="pg_list">
        {windowed(page, pages).map((item) =>
          typeof item === 'number' ? (
            <li key={item}>
              <button
                type="button"
                className={`pg_btn${item === page ? ' pg_btn--on' : ''}`}
                aria-label={`Page ${item}`}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => onChange(item)}
              >
                {item}
              </button>
            </li>
          ) : (
            <li key={item} className="pg_gap" aria-hidden="true">
              …
            </li>
          )
        )}
      </ul>

      <button type="button" className="pg_btn" onClick={() => onChange(page + 1)} disabled={page === pages} aria-label="Next page">
        →
      </button>
    </nav>
  );
}