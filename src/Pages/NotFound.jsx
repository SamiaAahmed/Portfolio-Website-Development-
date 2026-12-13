import Button from '../Components/Comman/Button';
import PageShell from '../Components/Comman/PageShell';
import usePageTitle from '../lib/usePageTitle';
import './NotFound.css';

export default function NotFound() {
  usePageTitle('Page not found · Samia');

  return (
    <PageShell
      label="404"
      title="We can’t find *that* page."
      intro="The link may be broken or the page may have moved. Head back home or explore my latest projects."
      actions={
        <>
          <Button to="/">Back to home</Button>
          <Button to="/projects" variant="blue">
            View my work
          </Button>
        </>
      }
    >
      <div className="nf_code" aria-hidden="true">
        404
      </div>
    </PageShell>
  );
}