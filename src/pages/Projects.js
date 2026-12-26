import { play } from "../sound/player";
import projects from "../content/projects";

function Projects() {
  return (
    <div className="projects">
      {projects.map((project, index) => (
        <details key={project.title} open={index === 0}>
          <summary onClick={() => play("toggle")}>
            <h2>{project.title}</h2>
          </summary>
          <div className="project">
            <img src={project.image} alt="" loading="lazy" />
            <div>
              {project.description}
              <ul className="tags">
                {project.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              {project.status && <p className="status">{project.status}</p>}
              {project.github && (
                <a
                  className="button"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub
                </a>
              )}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}

export default Projects;
