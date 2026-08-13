import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader.jsx";
import "../styles/about.css";

const JOURNEY = [
  {
    year: "2020",
    title: "Secondary Education",
    text: "Completed 10th from Ajmer Rajasthan Board with 90%, building the academic foundation for further studies.",
  },
  {
    year: "2023",
    title: "Started B.Tech in Computer Science",
    text: "Started Bachelor of Technology in Computer Science at Bikaner Technical University, Rajasthan.",
  },
  {
    year: "2026",
    title: "Started Professional Web Development",
    text: "Joined DigitalAddWorld as a Web Developer and gained hands-on experience working on real-world web applications.",
  },
  {
    year: "2026",
    title: "Real-world Projects & MERN Development",
    text: "Worked on e-commerce and healthcare projects while building practical experience with React.js, Node.js, Express.js and MongoDB.",
  },
];

const EDUCATION = [
  {
    year: "2023 – Present",
    degree: "Bachelor of Technology",
    field: "Computer Science",
    institute: "Bikaner Technical University, Rajasthan",
  },
  {
    year: "2022 – 2023",
    degree: "Senior Secondary (12th)",
    field: "Ajmer, Rajasthan Board",
    institute: "80%",
  },
  {
    year: "2020 – 2021",
    degree: "Secondary (10th)",
    field: "Ajmer, Rajasthan Board",
    institute: "90%",
  },
];

const SKILLS = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React.js", "Responsive Web Design"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "Basic MongoDB"],
  },
  {
    title: "Database & Deployment",
    items: ["Firebase", "Vercel", "Render"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Claude AI", "Excel", "Canva"],
  },
];

const PROJECTS = [
  {
    number: "01",
    title: "StoreMarket",
    category: "E-Commerce Web Application",
    text: "A responsive MERN-based e-commerce application with product browsing, shopping flows and an admin panel for product management.",
  },
  {
    number: "02",
    title: "Your Dentist",
    category: "Dental Clinic Website",
    text: "A responsive dental clinic website with separate sections for services, treatments and clinic information, along with WhatsApp and email contact functionality.",
  },
  {
    number: "03",
    title: "Refix",
    category: "Movie Information Web Application",
    text: "A React and JavaScript application that uses a public API to dynamically display movie information with Firebase authentication.",
  },
  {
    number: "04",
    title: "Weather Forecast",
    category: "Real-Time Weather Application",
    text: "A responsive weather application that integrates a weather API and provides location-based real-time weather information.",
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="The developer behind the code"
        subtitle="A closer look at my background, experience, education and how I approach building for the web."
      />

      <main className="about-page">

        {/* INTRO */}
        <section className="about__intro">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="about__text"
          >
            <span className="about__eyebrow">ABOUT ME</span>

            <h2>
              Building clean, responsive and
              <span> user-focused </span>
              web experiences.
            </h2>

            <p>
              I'm a Web Developer with practical, hands-on experience building
              responsive and interactive web applications. During my three-month
              experience at <strong>DigitalAddWorld</strong>, I worked on
              real-world projects and gained exposure to both frontend and
              backend development.
            </p>

            <p>
              I work primarily with <strong>React.js</strong> and{" "}
              <strong>JavaScript</strong> for frontend development and have
              practical familiarity with <strong>Node.js</strong>,{" "}
              <strong>Express.js</strong> and <strong>MongoDB</strong> for
              backend functionality.
            </p>

            <p>
              I've also worked with APIs, Firebase and modern deployment
              platforms. I enjoy turning ideas into responsive interfaces that
              are simple, functional and easy to use.
            </p>
          </motion.div>

          {/* QUICK STATS */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="about__stats"
          >
            <div className="about__stat">
              <strong>3+</strong>
              <span>Months Experience</span>
            </div>

            <div className="about__stat">
              <strong>4</strong>
              <span>Featured Projects</span>
            </div>

            <div className="about__stat">
              <strong>5+</strong>
              <span>Development Areas</span>
            </div>

            <div className="about__stat">
              <strong>2023</strong>
              <span>B.Tech Started</span>
            </div>
          </motion.div>
        </section>

        {/* EXPERIENCE */}
        <section className="about__section">
          <div className="about__section-heading">
            <span>EXPERIENCE</span>
            <h2>Professional Experience</h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="experience-card"
          >
            <div className="experience-card__top">
              <div>
                <span className="experience-card__company">
                  DigitalAddWorld
                </span>
                <h3>Web Developer</h3>
              </div>

              <div className="experience-card__date">
                <span>May 2026 – July 2026</span>
                <small>Jaipur, Rajasthan</small>
              </div>
            </div>

            <p>
              Worked on responsive web applications and gained practical
              experience in frontend development, backend integration, APIs
              and database functionality.
            </p>

            <div className="experience-card__highlights">
              <div>
                <span>01</span>
                <p>
                  Built responsive e-commerce interfaces using React.js and
                  MERN stack.
                </p>
              </div>

              <div>
                <span>02</span>
                <p>
                  Developed an admin panel for managing products and product
                  information.
                </p>
              </div>

              <div>
                <span>03</span>
                <p>
                  Worked with Node.js, Express.js and MongoDB for backend
                  functionality.
                </p>
              </div>

              <div>
                <span>04</span>
                <p>
                  Integrated frontend applications with backend APIs and
                  worked with deployment platforms.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* EDUCATION */}
        <section className="about__section">
          <div className="about__section-heading">
            <span>EDUCATION</span>
            <h2>Academic Background</h2>
          </div>

          <div className="education-grid">
            {EDUCATION.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="education-card"
              >
                <span className="education-card__year">
                  {item.year}
                </span>

                <h3>{item.degree}</h3>

                <p className="education-card__field">
                  {item.field}
                </p>

                <p className="education-card__institute">
                  {item.institute}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="about__section">
          <div className="about__section-heading">
            <span>TECHNICAL SKILLS</span>
            <h2>Tools & Technologies</h2>
          </div>

          <div className="skills-grid">
            {SKILLS.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="skill-card"
              >
                <h3>{skill.title}</h3>

                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECT HIGHLIGHTS */}
        <section className="about__section">
          <div className="about__section-heading">
            <span>PROJECTS</span>
            <h2>Things I've Built</h2>
          </div>

          <div className="about-projects">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="about-project"
              >
                <span>{project.number}</span>

                <div>
                  <small>{project.category}</small>
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* JOURNEY */}
        <section className="about__section about__journey">
          <div className="about__section-heading">
            <span>MY JOURNEY</span>
            <h2>Developer Journey</h2>
          </div>

          <ol className="timeline">
            {JOURNEY.map((item, index) => (
              <motion.li
                className="timeline__item"
                key={`${item.year}-${item.title}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="timeline__marker" />

                <div>
                  <span className="timeline__year">
                    {item.year}
                  </span>

                  <p className="timeline__title">
                    {item.title}
                  </p>

                  <p className="timeline__text">
                    {item.text}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </section>

      </main>
    </>
  );
}