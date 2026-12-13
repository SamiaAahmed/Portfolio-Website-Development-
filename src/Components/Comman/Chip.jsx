import './Chip.css';

// Filter chip. `active` highlights it.
export default function Chip({ active = false, onClick, children }) {
  return (
    <button type="button" className={`chip${active ? ' chip--on' : ''}`} aria-pressed={active} onClick={onClick}>
      {children}
    </button>
  );
}