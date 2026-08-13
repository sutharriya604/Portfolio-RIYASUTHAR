import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "../components/Button.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SkillCard from "../components/SkillCard.jsx";
import { featuredProjects } from "../data/projects.js";
import { skillCategories, featuredSkillNames } from "../data/skills.js";
import "../styles/home.css";

// Flatten skill categories down to just the featured names, keeping their icons.
const previewSkills = skillCategories
  .flatMap((c) => c.skills)
  .filter((s) => featuredSkillNames.includes(s.name));

/**
 * Home page — hero + short previews only.
 * Full detail for each area lives on its own route (/about, /skills, etc).
 */
export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero__grid" aria-hidden="true" />
        <div className="hero__particles" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <span
              key={i}
              className="particle"
              style={{
                left: `${(i * 37) % 100}%`,
                animationDelay: `${(i * 0.6) % 8}s`,
                animationDuration: `${9 + (i % 5)}s`,
              }}
            />
          ))}
        </div>

        <div className="hero__inner">
          <div className="hero__copy">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="badge"
            >
              <span className="badge__dot" /> Available for opportunities
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 0.84, 0.32, 1] }}
              className="hero__title"
            >
              Hi, I&rsquo;m <span className="hero__title--gold">Riya Suthar</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="hero__role"
            >
              Web Developer <span className="hero__pipe">|</span> MERN Stack Developer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="hero__intro"
            >
              I build modern, responsive and user-focused web applications using
              React.js, JavaScript and the MERN stack.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="hero__cta"
            >
              <Button to="/projects" variant="gold">
                View My Projects <ArrowRight size={16} />
              </Button>
              <Button to="/contact" variant="ghost">
                Let&rsquo;s Connect
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 0.84, 0.32, 1] }}
          >
            <DevMark />
          </motion.div>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* ---------- SHORT INTRODUCTION ---------- */}
      <section className="home-section">
        <div className="max-w-content mx-auto px-6">
          <SectionTitle eyebrow="Introduction" title="A developer who ships complete solutions" />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-muted max-w-2xl mt-5 leading-relaxed"
          >
            I'm a Web Developer with hands-on experience across the MERN stack —
            from building responsive React interfaces to the Node.js and MongoDB
            systems behind them. Read more on the{" "}
            <a href="/about" className="text-gold underline underline-offset-4">
              About page
            </a>
            .
          </motion.p>
        </div>
      </section>

      {/* ---------- FEATURED PROJECTS PREVIEW ---------- */}
      <section className="home-section home-section--tint">
        <div className="max-w-content mx-auto px-6">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <SectionTitle eyebrow="Selected Work" title="Featured projects" />
            <Button to="/projects" variant="ghost" className="btn--sm">
              View all projects <ArrowRight size={14} />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {featuredProjects.map((project, i) => (
              <ProjectCard project={project} index={i} key={project.id} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SKILLS PREVIEW ---------- */}
      <section className="home-section">
        <div className="max-w-content mx-auto px-6">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <SectionTitle eyebrow="Capabilities" title="Core skills" />
            <Button to="/skills" variant="ghost" className="btn--sm">
              View all skills <ArrowRight size={14} />
            </Button>
          </div>

          <div className="flex flex-wrap gap-3 mt-10">
            {previewSkills.map((s, i) => (
              <SkillCard key={s.name} name={s.name} icon={s.icon} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="home-cta">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="max-w-content mx-auto px-6 flex flex-col items-center"
        >
          <Sparkles size={22} className="text-gold mb-4" />
          <h2 className="font-serif font-medium text-white text-[clamp(1.8rem,4vw,2.6rem)] mb-4">
            Let&rsquo;s build something great together
          </h2>
          <p className="text-muted max-w-md mb-8">
            Have a project idea, collaboration opportunity or developer role?
            I&rsquo;d love to hear from you.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Button to="/contact" variant="gold">Get in touch</Button>
            <Button to="/about" variant="ghost">More about me</Button>
          </div>
        </motion.div>
      </section>
    </>
  );
}

/* Abstract geometric developer glyph — intentionally not a stock photo. */
function DevMark() {
  return (
    <div className="devmark">
      <svg viewBox="0 0 360 360" className="devmark__svg" aria-hidden="true">
        <circle cx="180" cy="180" r="150" className="devmark__ring devmark__ring--slow" />
        <circle cx="180" cy="180" r="115" className="devmark__ring devmark__ring--rev" />
        <polygon points="180,60 285,120 285,240 180,300 75,240 75,120" className="devmark__poly" />
        <path d="M140 150 L110 180 L140 210" className="devmark__bracket" />
        <path d="M220 150 L250 180 L220 210" className="devmark__bracket" />
        <line x1="195" y1="140" x2="165" y2="220" className="devmark__slash" />
        {Array.from({ length: 5 }).map((_, i) => (
          <circle
            key={i}
            cx={180 + Math.cos((i / 5) * Math.PI * 2) * 150}
            cy={180 + Math.sin((i / 5) * Math.PI * 2) * 150}
            r="3"
            className="devmark__node"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}
      </svg>
      <div className="devmark__card devmark__card--a">
        <span className="devmark__dot" /> React.js
      </div>
      <div className="devmark__card devmark__card--b">
        <span className="devmark__dot" /> Node · Express · MongoDB
      </div>
    </div>
  );
}
