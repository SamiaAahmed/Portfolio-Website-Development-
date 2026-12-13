import { useParams } from 'react-router-dom';
import useProject from '../lib/useProject';
import usePageTitle from '../lib/usePageTitle';
import Button from '../Components/Comman/Button';
import Cover from '../Components/Comman/Cover';
import PageShell from '../Components/Comman/PageShell';
import ScreensCarousel from '../Components/Project/ScreensCarousel';
import './ProjectDetail.css';

const withProtocol = (url) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);

export default function ProjectDetail() {
  const { slug } = useParams();
  const { status, project, images, next } = useProject(slug);
  usePageTitle(project ? `${project.title} · Samia` : 'Project · Samia');

  if (status === 'loading') {
    return <PageShell tuck label="Project" title="Loading *project…*" />;
  }

  if (status === 'missing') {
    return (
      <PageShell
        tuck
        label="Project"
        title="Project *not found*"
        intro="This project may have moved or been removed."
        actions={
          <Button to="/projects" variant="blue">
            See all projects
          </Button>
        }
      />
    );
  }

  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Type', value: project.type },
  ].filter((m) => m.value);
  const steps = [
    { label: '01 Research', text: project.research },
    { label: '02 Design', text: project.design },
  ].filter((s) => s.text);
  const hasOverview = project.overview || project.objectives || project.audience;

  const actions =
    project.deployment || project.videoUrl ? (
      <>
        {project.deployment && <Button href={withProtocol(project.deployment)}>Live link ↗</Button>}
        {project.videoUrl && (
          <Button href={project.videoUrl} variant="blue">
            Watch video ↗
          </Button>
        )}
      </>
    ) : null;

  return (
    <PageShell
      label={project.category || 'Project'}
      title={project.title}
      intro={project.description}
      actions={actions}
    >
      <div className="pd_cover_wrap">
        <div className="pd_cover">
          <Cover project={project} />
        </div>
      </div>

      {meta.length > 0 && (
        <dl className="pd_meta">
          {meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {(hasOverview || steps.length > 0) && (
        <section className="pd_panel shell_blue">
          {hasOverview && (
            <div className="pd_section">
              <h2 className="pd_h2">Overview</h2>
              <div>
                {project.overview && <p className="pd_text">{project.overview}</p>}
                {project.objectives && (
                  <p className="pd_text">
                    <strong>Objectives</strong>
                    <br />
                    {project.objectives}
                  </p>
                )}
                {project.audience && (
                  <p className="pd_text">
                    <strong>Who it is for</strong>
                    <br />
                    {project.audience}
                  </p>
                )}
              </div>
            </div>
          )}

          {steps.length > 0 && (
            <div className="pd_process">
              <h2 className="pd_h2">Process</h2>
              <div className="pd_steps">
                {steps.map((s) => (
                  <article key={s.label} className="pd_step">
                    <h3>{s.label}</h3>
                    <p>{s.text}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {images.length > 0 && (
        <div className="pd_screens">
          <ScreensCarousel key={project.id} images={images} title={project.title} />
        </div>
      )}

      {project.outcome && (
        <section className="pd_outcome">
          <p className="pd_kicker">Outcome</p>
          <h2>{project.outcome}</h2>
        </section>
      )}

      {next && (
        <section className="pd_next">
          <div>
            <p className="pd_next_kicker">Next project</p>
            <h2>{next.title}</h2>
          </div>
          <Button to={`/projects/${next.slug}`}>View project →</Button>
        </section>
      )}
    </PageShell>
  );
}