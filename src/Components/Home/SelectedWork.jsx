import { useState } from 'react';
import useSelectedWork from '../../lib/useSelectedWork';
import Button from '../Comman/Button';
import Chip from '../Comman/Chip';
import Tag from '../Comman/Tag';
import ProjectCard from '../Comman/ProjectCard';
import ProjectMini from '../Comman/ProjectMini';
import './SelectedWork.css';

// Filter chips, the main project with its details, and the next projects underneath.
export default function SelectedWork() {
  const projects = useSelectedWork();
  const [filter, setFilter] = useState('all');
  const [mainId, setMainId] = useState(null);

  const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))];
  const list = (filter === 'all' ? projects : projects.filter((p) => p.category === filter)).slice(0, 4);
  const main = list.find((p) => p.id === mainId) ?? list[0];
  if (!main) return null;
  const tags = [main.category].filter(Boolean);

  const pick = (category) => {
    setFilter(category);
    setMainId(null);
  };

  return (
    <div className="sw">
      <h2 className="sw_heading">Selected work</h2>

      <div className="sw_chips" role="group" aria-label="Filter projects">
        {['all', ...categories].map((c) => (
          <Chip key={c} active={filter === c} onClick={() => pick(c)}>
            {c === 'all' ? 'Selected work' : c}
          </Chip>
        ))}
      </div>

      <div className="sw_main" key={main.id}>
        <ProjectCard project={main} number={list.indexOf(main) + 1} />

        <div className="sw_info">
          {tags.length > 0 && (
            <div className="sw_tags">
              {tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          )}
          <h3 className="sw_title">{main.title}</h3>
          {main.description && <p className="sw_desc">{main.description}</p>}
          <Button to={`/projects/${main.slug}`}>View project →</Button>
        </div>
      </div>

      {list.length > 1 && (
        <div className="sw_minis">
          {list.map((p, i) =>
            p === main ? null : <ProjectMini key={p.id} project={p} number={i + 1} onSelect={() => setMainId(p.id)} />
          )}
        </div>
      )}
    </div>
  );
}