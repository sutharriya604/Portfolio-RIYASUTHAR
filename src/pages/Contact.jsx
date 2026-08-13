import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, ArrowUpRight } from "lucide-react";
import "../styles/contact.css";

export default function Contact() {
  return (
    <main className="contact-page">

      <motion.section
        className="contact__content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >

        <span className="contact__eyebrow">
          LET'S CONNECT
        </span>

        <h1 className="contact__title">
          Have an idea worth building?
          <span> Let's bring it to life.</span>
        </h1>

        <p className="contact__intro">
         I'm open to new opportunities, interesting projects and collaborations where I can learn, contribute and build something meaningful.
        </p>

        {/* EMAIL */}
        <a
          href="mailto:sutharriya604@gmail.com"
          className="contact__email"
        >
          sutharriya604@gmail.com
          <ArrowUpRight size={22} />
        </a>

        {/* CONTACT LINKS */}
        <div className="contact__links">

          <a
            href="mailto:sutharriya604@gmail.com"
            className="contact__link"
          >
            <Mail size={16} />
            <span>Email</span>
          </a>

          <a
            href="https://github.com/sutharriya604"
            target="_blank"
            rel="noreferrer"
            className="contact__link"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/riyasuthar17/"
            target="_blank"
            rel="noreferrer"
            className="contact__link"
          >
            <Linkedin size={16} />
            <span>LinkedIn</span>
          </a>

          <div className="contact__location">
            <MapPin size={16} />
            <span>Rajasthan, India</span>
          </div>

        </div>

        {/* BOTTOM NOTE */}
        <div className="contact__availability">
          <span className="contact__dot"></span>
          <span>Open to opportunities</span>
        </div>

      </motion.section>

    </main>
  );
}