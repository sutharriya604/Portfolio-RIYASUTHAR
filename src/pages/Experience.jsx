import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader.jsx";
import { experience } from "../data/experience.js";
import "../styles/experience.css";

/**
 * /experience — reads from data/experience.js so new roles
 * can be appended there without touching this page.
 */
export default function Experience() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Where I've worked"
        subtitle="A timeline of my professional experience building for the web."
      />

      <div className="exp-list">
        {experience.map((job) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="exp"
          >
            <div className="exp__rail">
              <motion.span
                className="exp__rail-fill"
                initial={{ height: "0%" }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
            </div>

            <div className="exp__content">
              <div className="exp__head">
                <div>
                  <h3 className="exp__company">{job.company}</h3>
                  <p className="exp__role">{job.role}</p>
                </div>
                <span className="exp__duration">{job.duration}</span>
              </div>
              <p className="exp__desc">{job.description}</p>
              <div className="exp__tags">
                {job.technologies.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}
