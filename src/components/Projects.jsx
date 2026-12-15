import projects from "../data/projects";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

// A link is only rendered when it has a value; placeholders like [ADD ...] stay visible as text.
function ProjectLink({ href, label }) {
  if (!href) return null;
  if (href.startsWith("[")) return <span className="placeholder">{href}</span>;
  return (
    <a href={href} target="_blank" rel="noreferrer" className="link">
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" eyebrow="What I built" title="Projects" />

      <div className="projects__grid">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 100} className="card projects__card">
            <p className="projects__meta">
              {project.context} · {project.date}
            </p>
            <h3 className="card__title">{project.title}</h3>
            <p>{project.description}</p>
            <ul className="tags">
              {project.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
            <div className="projects__links">
              <ProjectLink href={project.liveUrl} label="Live link" />
              <ProjectLink href={project.codeUrl} label="Code" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
