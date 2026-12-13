import Button from './Button';
import './CtaBand.css';

export default function CtaBand({
  title = 'Let’s make something',
  accent = 'worth remembering.',
  to = '/contact',
  label = 'Say hello →',
}) {
  return (
    <section className="cta">
      <h2>
        {title} <span>{accent}</span>
      </h2>
      <Button to={to} variant="blue" size="lg">
        {label}
      </Button>
    </section>
  );
}