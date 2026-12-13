import Button from '../Components/Comman/Button';
import usePageTitle from '../lib/usePageTitle';
import './NotFound.css';

export default function NotFound() {
  usePageTitle('Page not found · Samia');

  return (
    <main className="nf">
      <div className="nf_card">
        <p className="nf_kicker">Error 404 · Page not found</p>
        <div className="nf_code" aria-hidden="true">
          404
        </div>
        <h1 className="nf_title">We can’t find that page.</h1>
        <p className="nf_text">
          The link may be broken or the page may have moved. Head back home or explore my latest projects.
        </p>
        <div className="nf_actions">
          <Button to="/" variant="blue">
            Back to home
          </Button>
          <Button to="/projects" variant="blue">
            View my work
          </Button>
        </div>
      </div>
    </main>
  );
}