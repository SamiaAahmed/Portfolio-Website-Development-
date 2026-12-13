import { useParams } from 'react-router-dom';
import useProject from '../lib/useProject';
import usePageTitle from '../lib/usePageTitle';
import Button from '../Components/Comman/Button';
import Cover from '../Components/Comman/Cover';
import Tag from '../Components/Comman/Tag';
import ScreensCarousel from '../Components/Project/ScreensCarousel';
import './ProjectDetail.css';

const withProtocol = (url) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);
const shortUrl = (url) => url.replace(/^https?:\/\//i, '').replace(/\/$/, '');

export default function ProjectDetail() {
  const { slug } = useParams();
  const { status, project, images, next } = useProject(slug);
  usePageTitle(project ? `${project.title} · Samia` : 'Project · Samia');

  if (status === 'loading') {
    return (
      <main className="pd_state">
        <p>Loading project…</p>
      </main>
    );
  }

  if (status === 'missing') {
    return (
      <main className="pd_state">
        <h1>Project not found</h1>
        <p>This project may have moved or been removed.</p>
        <Button to="/projects" variant="blue">
          See all projects
        </Button>
      </main>
    );
  }

  const tags = [project.category, project.type].filter(Boolean);
  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Type', value: project.type },
    { label: 'Live link', value: project.deployment, href: project.deployment && withProtocol(project.deployment) },
    { label: 'Video', value: project.videoUrl && 'Watch the video', href: project.videoUrl },
  ].filter((m) => m.value);
  const steps = [
    { label: '01 Research', text: project.research },
    { label: '02 Design', text: project.design },
  ].filter((s) => s.text);
  const hasOverview = project.overview || project.objectives || project.audience;

  return (
    <main className="pd">
      <section className="pd_hero">
        {tags.length > 0 && (
          <div className="pd_tags">
            {tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
        <h1 className="pd_title">{project.title}</h1>
        {project.description && <p className="pd_lead">{project.description}</p>}
      </section>

      <div className="pd_coverwrap">
        <div className="pd_cover">
          <Cover project={project} />
        </div>
      </div>

      {meta.length > 0 && (
        <dl className="pd_meta">
          {meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>
                {m.href ? (
                  <a href={m.href} target="_blank" rel="noopener noreferrer">
                    {m.label === 'Live link' ? shortUrl(m.value) : m.value} ↗
                  </a>
                ) : (
                  m.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {hasOverview && (
        <section className="pd_section">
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
        </section>
      )}

      {steps.length > 0 && (
        <section className="pd_process">
          <h2 className="pd_h2">Process</h2>
          <div className="pd_steps">
            {steps.map((s) => (
              <article key={s.label} className="pd_step">
                <h3>{s.label}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {images.length > 0 && <ScreensCarousel key={project.id} images={images} title={project.title} />}

      {project.outcome && (
        <section className="pd_outcome">
          <p className="pd_kicker">Outcome</p>
          <h2>{project.outcome}</h2>
        </section>
      )}

      {next && (
        <section className="pd_next">
          <div>
            <p className="pd_kicker">Next project</p>
            <h2>{next.title}</h2>
          </div>
          <Button to={`/projects/${next.slug}`}>View project →</Button>
        </section>
      )}
    </main>
  );
}