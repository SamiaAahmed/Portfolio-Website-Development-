import { useState } from 'react';
import './Cover.css';

// A project's image (the thumbnail from Supabase). Until it loads, or if it fails, a gradient with the title shows.
export default function Cover({ project }) {
  const [failed, setFailed] = useState(false);
  const showImage = project.image && !failed;
  return (
    <div className="cover" style={{ '--a': project.a, '--b': project.b }}>
      {showImage ? (
        <img
          src={project.image}
          alt=""
          onError={() => {
            console.warn('Thumbnail failed to load:', project.title, project.image);
            setFailed(true);
          }}
        />
      ) : (
        <b>{project.title}</b>
      )}
    </div>
  );
}