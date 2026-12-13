import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useSelectedWork from '../lib/useSelectedWork';
import usePageTitle from '../lib/usePageTitle';
import { reducedMotion } from '../lib/motion';
import PageShell from '../Components/Comman/PageShell';
import CtaBand from '../Components/Comman/CtaBand';
import Chip from '../Components/Comman/Chip';
import Tag from '../Components/Comman/Tag';
import ProjectCard from '../Components/Comman/ProjectCard';
import Reveal from '../Components/Comman/Reveal';
import Pagination from '../Components/Comman/Pagination';
import './Projects.css';

const PAGE_SIZE = 6;

export default function Projects() {
  usePageTitle('Projects · Samia');
  const projects = useSelectedWork();
  const { state } = useLocation();
  const navigate = useNavigate();
  const panelRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const target = state?.projectId && projects.find((p) => p.id === state.projectId);
    if (target) navigate(`/projects/${target.slug}`, { replace: true });
  }, [state, projects, navigate]);

  const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))];
  const q = query.trim().toLowerCase();
  const filtered = projects
    .map((p, i) => ({ ...p, number: i + 1 }))
    .filter((p) => filter === 'all' || p.category === filter)
    .filter((p) => !q || `${p.title} ${p.category} ${p.type} ${p.description}`.toLowerCase().includes(q));

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const start = (current - 1) * PAGE_SIZE;
  const shown = filtered.slice(start, start + PAGE_SIZE);

  const pickFilter = (c) => {
    setFilter(c);
    setPage(1);
  };
  const changeQuery = (value) => {
    setQuery(value);
    setPage(1);
  };
  const goTo = (p) => {
    setPage(p);
    panelRef.current?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <PageShell
      label="Projects"
      title="All my *projects*"
      intro="Design, development, games, branding and photography. Pick a project to see the story behind it."
    >
      <section ref={panelRef} className="pj_panel shell_blue">
        <div className="pj_tools">
          <label className="pj_search">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => changeQuery(e.target.value)}
              placeholder="Search projects"
              aria-label="Search projects"
            />
          </label>

          <div className="pj_chips" role="group" aria-label="Filter projects">
            {['all', ...categories].map((c) => (
              <Chip key={c} active={filter === c} onClick={() => pickFilter(c)}>
                {c === 'all' ? 'All' : c}
              </Chip>
            ))}
          </div>
        </div>

        <p className="pj_count" aria-live="polite">
          {filtered.length === 0
            ? 'No projects found'
            : `Showing ${start + 1}–${start + shown.length} of ${filtered.length} projects`}
        </p>

        {filtered.length === 0 ? (
          <p className="pj_empty">Nothing matches that search. Try another word or filter.</p>
        ) : (
          <div className="pj_grid" key={`${current}-${filter}`}>
            {shown.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 90}>
                <Link to={`/projects/${p.slug}`} className="pj_card">
                  <ProjectCard project={p} number={p.number} small />
                  <span className="pj_row">
                    <b>{p.title}</b>
                    {p.category && <Tag small>{p.category}</Tag>}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        <Pagination page={current} pages={pages} onChange={goTo} />
      </section>

      <CtaBand />
    </PageShell>
  );
}