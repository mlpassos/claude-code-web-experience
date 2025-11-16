import { useState, useEffect } from 'react';
import type { ProjectCollection } from '@mlpassos/models';
import './App.css';

function App() {
  const [projects, setProjects] = useState<ProjectCollection | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:3000/api/projects')
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="App">
      <h1>mlpassos - Personal Website</h1>
      <p>Welcome to my TypeScript monorepo!</p>

      <h2>Projects ({projects?.total || 0})</h2>
      <div className="projects">
        {projects?.projects.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="technologies">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
