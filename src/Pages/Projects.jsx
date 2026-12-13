import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useSelectedWork from '../lib/useSelectedWork';
import usePageTitle from '../lib/usePageTitle';
import ProjectCard from '../Components/Comman/ProjectCard';
import Tag from '../Components/Comman/Tag';
import './Projects.css';

export default function Projects() {
  usePageTitle('Projects · Samia');
  const projects = useSelectedWork();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const target = state?.projectId && projects.find((p) => p.id === state.projectId);
    if (target) navigate(`/projects/${target.slug}`, { replace: true });
  }, [state, projects, navigate]);

  const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))];
  const q = query.trim().toLowerCase();
  const shown = projects
    .map((p, i) => ({ ...p, number: i + 1 }))
    .filter((p) => filter === 'all' || p.category === filter)
    .filter((p) => !q || `${p.title} ${p.category} ${p.type} ${p.description}`.toLowerCase().includes(q));

  return (
    <main className="pj">
      <h1 className="pj_title">Projects</h1>

      <label className="pj_search">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects"
          aria-label="Search projects"
        />
      </label>

      <div className="pj_filters" role="group" aria-label="Filter projects">
        {['all', ...categories].map((c) => (
          <button
            key={c}
            type="button"
            className={`pj_chip${filter === c ? ' pj_chip--on' : ''}`}
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
          >
            {c === 'all' ? 'All' : c}
          </button>
        ))}
      </div>

      <p className="pj_count" aria-live="polite">
        {shown.length} {shown.length === 1 ? 'project' : 'projects'}
      </p>

      {shown.length === 0 ? (
        <p className="pj_empty">Nothing matches that search. Try another word or filter.</p>
      ) : (
        <div className="pj_grid">
          {shown.map((p) => (
            <Link key={p.id} to={`/projects/${p.slug}`} className="pj_card">
              <ProjectCard project={p} number={p.number} small />
              <b className="pj_name">{p.title}</b>
              {p.category && <Tag>{p.category}</Tag>}
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}