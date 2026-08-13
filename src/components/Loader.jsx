import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * One-time entrance loader shown while the app first mounts.
 */
export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <span className="loader__mark">
            RIYA SUTHAR<span className="text-gold">.</span>
          </span>
          <motion.span
            className="loader__line"
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
