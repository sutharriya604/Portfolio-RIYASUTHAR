import { motion } from "framer-motion";
import Button from "../components/Button.jsx";

/** Catch-all route for any unmatched URL. */
export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-serif text-gold text-7xl mb-4"
      >
        404
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-serif text-white text-3xl mb-4"
      >
        Page not found
      </motion.h1>
      <p className="text-muted max-w-sm mb-8">
        The page you're looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Button to="/" variant="gold">Back to Home</Button>
    </div>
  );
}
