import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Github, Linkedin, MapPin } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import "../styles/contact.css";

/**
 * /contact — standalone page with its own form state.
 * No submission backend is wired up; swap handleSubmit for a real API call when ready.
 */
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Build Something Great"
        subtitle="Have a project idea, collaboration opportunity or developer role? I'd love to hear from you."
      />

      <div className="contact__grid">
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="contact__form"
        >
          <label className="field">
            <span>Name</span>
            <input
              required
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
            />
          </label>
          <label className="field">
            <span>Email</span>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@email.com"
            />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project..."
            />
          </label>
          <button type="submit" className="btn-base btn-gold inline-flex items-center gap-2 rounded-[3px] px-6 py-3 text-sm self-start">
            {sent ? "Message Sent" : "Send Message"} <Send size={15} />
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="contact__card"
        >
          <p className="contact__card-label">Reach me directly</p>
          <a className="social-link" href="mailto:sutharriya604@gmail.com">
            <Mail size={17} /> sutharriya604@gmail.com
          </a>
          <a className="social-link" href="https://github.com/sutharriya604" target="_blank" rel="noreferrer">
            <Github size={17} /> github.com/sutharriya604
          </a>
          <a className="social-link" href="https://www.linkedin.com/in/riyasuthar17/" target="_blank" rel="noreferrer">
            <Linkedin size={17} /> linkedin.com/in/riyasuthar17
          </a>
          <div className="contact__row">
            <MapPin size={17} /> Open to remote &amp; on-site roles
          </div>
        </motion.div>
      </div>
    </>
  );
}
