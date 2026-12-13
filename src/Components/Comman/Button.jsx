import { Link } from 'react-router-dom';
import './Button.css';

// Pill button. Give it `to` to make it a link, or `onClick` to make it a plain button.
// variant: 'lime' | 'blue'   size: 'lg' for the big version
export default function Button({ to, state, onClick, variant = 'lime', size, children }) {
  const className = `btn btn--${variant}${size === 'lg' ? ' btn--lg' : ''}`;
  if (to) {
    return (
      <Link className={className} to={to} state={state}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}