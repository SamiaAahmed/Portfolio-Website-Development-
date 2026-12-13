import './Tag.css';

// Small outlined label (category, type...). `small` is the compact version for cards.
export default function Tag({ small = false, children }) {
  return <span className={`tag${small ? ' tag--small' : ''}`}>{children}</span>;
}