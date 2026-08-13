import { motion } from "framer-motion";

/**
 * Small eyebrow + heading used inside sections on the Home page.
 * For full page headers, use PageHeader.jsx instead.
 */
export default function SectionTitle({ eyebrow, title, align = "left" }) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.16, 0.84, 0.32, 1] }}
      className={`flex flex-col gap-2 ${alignment}`}
    >
      {eyebrow && (
        <span className="flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.22em] text-gold">
          <span className="h-px w-7 bg-gold inline-block" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-serif font-medium text-white text-[clamp(2rem,4vw,2.8rem)] leading-tight">
        {title}
      </h2>
    </motion.div>
  );
}
