import './ArrowButton.css';

// Round arrow button (previous / next)
export default function ArrowButton({ direction = 'next', label, onClick }) {
  return (
    <button type="button" className="arrow-btn" onClick={onClick} aria-label={label}>
      {direction === 'prev' ? '←' : '→'}
    </button>
  );
}