import { motion } from "framer-motion";

/**
 * Shared header banner used at the top of every inner page
 * (About, Skills, Experience, Projects, Contact).
 * Keeping this in one component means every page's header
 * stays visually consistent even as individual pages are redesigned.
 */
export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <header className="page-header">
      <div className="max-w-content mx-auto px-6">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.22em] text-gold"
        >
          <span className="h-px w-7 bg-gold inline-block" />
          {eyebrow}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 0.84, 0.32, 1] }}
          className="font-serif font-medium text-white text-[clamp(2.4rem,5vw,3.4rem)] leading-tight mt-3"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted max-w-xl mt-4 leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </header>
  );
}
