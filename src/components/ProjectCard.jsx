import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.16, 0.84, 0.32, 1],
      }}
      whileHover={{ y: -8 }}
      className="project-card"
    >
      <Link to={`/projects/${project.id}`} className="project-card__link">

        {/* Project Image */}
        <div className="project-card__image-wrap">
          <img
            src={project.image}
            alt={`${project.name} project preview`}
            className="project-card__image"
          />
        </div>

        {/* Project Content */}
        <div className="project-card__body">

          <span className="project-card__number">
            {project.number}
          </span>

          <p className="project-card__category">
            {project.category}
          </p>

          <h3 className="project-card__name">
            {project.name}
          </h3>

          <p className="project-card__desc">
            {project.description}
          </p>

          <div className="project-card__tech">
            {project.technologies.slice(0, 4).map((tech) => (
              <span className="tag tag--sm" key={tech}>
                {tech}
              </span>
            ))}
          </div>

        </div>
      </Link>
    </motion.div>
  );
}