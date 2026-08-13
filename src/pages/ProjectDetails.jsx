import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import Button from "../components/Button.jsx";
import { getProjectById } from "../data/projects.js";
import "../styles/projects.css";

/**
 * /projects/:id — one dynamic template that renders any project
 * from data/projects.js. Adding a project never requires a new page file.
 */
export default function ProjectDetails() {
  const { id } = useParams();
  const project = getProjectById(id);

  if (!project) {
    return (
      <div className="details__not-found">
        <h1 className="font-serif text-3xl text-white mb-4">Project not found</h1>
        <p className="mb-6">This project doesn&rsquo;t exist or may have been renamed.</p>
        <Button to="/projects" variant="gold">Back to Projects</Button>
      </div>
    );
  }

  return (
    <div className="details">
      <Link to="/projects" className="details__back">
        <ArrowLeft size={15} /> Back to Projects
      </Link>

      <div className="details__grid">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="details__mock"
        >
          <img
            src={project.image}
            alt={`${project.name} project preview`}
            className="details__image"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="details__category">{project.category}</span>
          <h1 className="details__name">{project.name}</h1>
          <p className="details__desc">{project.description}</p>

          <p className="details__label">Key Features</p>
          <ul className="details__features">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <p className="details__label">Technologies</p>
          <div className="details__tech">
            {project.technologies.map((t) => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>

          <div className="details__links">
            <Button href={project.github} variant="ghost">
              <Github size={15} /> GitHub
            </Button>
            <Button href={project.live} variant="gold">
              Live Demo <ExternalLink size={14} />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
