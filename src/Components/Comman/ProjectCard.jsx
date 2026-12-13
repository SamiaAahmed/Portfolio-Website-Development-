import Cover from './Cover';
import './ProjectCard.css';

// The "folder" card: a project image with the number tab in the corner. Only the data changes.
// `number` starts at 1. Use `small` for the smaller cards under the main project.
export default function ProjectCard({ project, number, small = false }) {
  return (
    <span className={`project-card${small ? ' project-card--small' : ''}`}>
      <Cover project={project} />
      <span className="project-card-tab">{String(number).padStart(2, '0')}</span>
    </span>
  );
}