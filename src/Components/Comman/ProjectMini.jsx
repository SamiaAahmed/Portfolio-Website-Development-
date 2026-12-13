import ProjectCard from './ProjectCard';
import Tag from './Tag';
import './ProjectMini.css';

export default function ProjectMini({ project, number, onSelect }) {
  return (
    <button type="button" className="project-mini" onClick={onSelect} aria-label={`Show ${project.title}`}>
      <ProjectCard project={project} number={number} small />
      <span className="project-mini-row">
        <b>{project.title}</b>
        {project.category && <Tag small>{project.category}</Tag>}
      </span>
      <span className="project-mini-desc">{project.description}</span>
    </button>
  );
}