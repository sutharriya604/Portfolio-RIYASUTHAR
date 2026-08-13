import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects, filterTags } from "../data/projects.js";
import "../styles/projects.css";

/**
 * /projects — full showcase, reading from data/projects.js.
 * Filtering happens client-side, no page reload / route change.
 */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Selected work"
        subtitle="Real projects built end-to-end, from interface to backend."
      />

      <div className="filters">
        {filterTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveFilter(tag)}
            className={`filter ${activeFilter === tag ? "filter--active" : ""}`}
          >
            {tag}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="project-empty">No projects match this filter yet.</p>
      ) : (
        <motion.div layout className="project-grid">
          {filtered.map((project, i) => (
            <ProjectCard project={project} index={i} key={project.id} />
          ))}
        </motion.div>
      )}
    </>
  );
}
