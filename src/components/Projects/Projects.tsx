import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { Button } from '@mui/material';
import { projects } from '../../data/projects';

const Projects = () => (
  <section id="proyectos" className="projects section">
    <div className="section__inner">
      <div className="section-heading reveal">
        <span className="eyebrow">Programa destacado</span>
        <h2>Aprende con una estructura simple y accionable</h2>
      </div>
      <div className="projects__grid">
        {projects.map((project) => (
          <article className={`project-card reveal ${project.featured ? 'project-card--featured' : ''}`} key={project.title}>
            <div className="project-card__media">
              <img src={project.image} alt={project.alt} loading={project.featured ? 'eager' : 'lazy'} />
            </div>
            <div className="project-card__body">
              <span>{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-card__chips">
                {project.technologies.map((tech) => (
                  <small key={tech}>{tech}</small>
                ))}
              </div>
              <Button href="#contacto" variant="text" endIcon={<ArrowOutwardIcon />}>
                Quiero informacion
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
