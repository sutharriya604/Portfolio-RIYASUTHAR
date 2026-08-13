import { motion } from "framer-motion";
import {
  FileCode, Palette, Braces, Atom, Smartphone, Server, Route,
  Database, GitBranch, Github, Flame, Triangle, Cloud, Webhook,
  ShieldCheck, CreditCard, Code2,
} from "lucide-react";

// Maps the icon name stored in data/skills.js to an actual lucide-react component.
const ICONS = {
  FileCode, Palette, Braces, Atom, Smartphone, Server, Route,
  Database, GitBranch, Github, Flame, Triangle, Cloud, Webhook,
  ShieldCheck, CreditCard,
};

export default function SkillCard({ name, icon, index = 0 }) {
  const Icon = ICONS[icon] || Code2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="skill-card"
    >
      <Icon size={18} className="text-gold" strokeWidth={1.6} />
      <span>{name}</span>
    </motion.div>
  );
}
