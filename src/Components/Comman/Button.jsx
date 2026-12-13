import { Link } from 'react-router-dom';
import './Button.css';

export default function Button({ to, href, state, onClick, variant = 'lime', size, children }) {
  const className = `btn btn--${variant}${size === 'lg' ? ' btn--lg' : ''}`;
  if (to) {
    return (
      <Link className={className} to={to} state={state}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}