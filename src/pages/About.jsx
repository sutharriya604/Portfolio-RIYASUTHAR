import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader.jsx";
import "../styles/about.css";

const JOURNEY = [
  {
    year: "2020",
    title: "Started building technical foundation",
    text: "Began learning the fundamentals of web development, laying the groundwork in logic, structure and design.",
  },
  {
    year: "2026",
    title: "Professional web development experience",
    text: "Joined DigitalAddWorld as a Web Developer, moving from foundational learning into production-facing work.",
  },
  {
    year: "2026",
    title: "Real-world projects & MERN applications",
    text: "Worked across real projects, building interfaces, integrating APIs and shipping complete MERN-based solutions.",
  },
];

/**
 * /about — fully independent page. Redesigning this file
 * has no effect on any other route.
 */
export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="The developer behind the code"
        subtitle="A closer look at my background, experience and how I approach building for the web."
      />

      <div className="about__grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="about__text"
        >
          <p>
            I'm a Web Developer with practical, hands-on experience building
            responsive and interactive web applications. Over three months at{" "}
            <strong>DigitalAddWorld</strong>, I worked on real-world web
            development projects that took me across the stack — from frontend
            interfaces down to backend logic and data.
          </p>
          <p>
            I'm comfortable working with <strong>React.js</strong> and{" "}
            <strong>JavaScript</strong> to build interfaces, and familiar with{" "}
            <strong>Node.js</strong>, <strong>Express.js</strong> and{" "}
            <strong>MongoDB</strong> for the systems behind them. My work has
            also included <strong>API integration</strong> and building with{" "}
            <strong>Firebase</strong>.
          </p>
          <p>
            What interests me most is building applications that are clean,
            responsive and genuinely easy to use — and continuing to grow as a
            developer with every project I take on.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.12 }}
        >
          <h3 className="about__timeline-title">Developer Journey</h3>
          <ol className="timeline">
            {JOURNEY.map((t) => (
              <li className="timeline__item" key={`${t.year}-${t.title}`}>
                <span className="timeline__marker" />
                <div>
                  <span className="timeline__year">{t.year}</span>
                  <p className="timeline__title">{t.title}</p>
                  <p className="timeline__text">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </>
  );
}
