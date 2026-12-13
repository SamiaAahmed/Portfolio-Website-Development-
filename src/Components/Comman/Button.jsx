import { Link } from 'react-router-dom';
import './Button.css';

// Pill button. Give it `to` to make it a link, or `onClick` to make it a plain button.
export default function Button({ to, state, onClick, variant = 'lime', size, children }) {
  const className = `btn btn--${variant}${size === 'lg' ? ' btn--lg' : ''}`;
  // ...rest unchanged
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