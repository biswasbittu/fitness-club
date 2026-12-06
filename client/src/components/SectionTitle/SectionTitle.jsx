import { motion } from "framer-motion";

// Reusable heading for every section: small orange label + big title + optional text
function SectionTitle({ label, title, highlight, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} // start: invisible and 30px lower
      whileInView={{ opacity: 1, y: 0 }} // when visible: fade in and slide up
      viewport={{ once: true }} // animate only once
      transition={{ duration: 0.6 }}
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-brand">
        {label}
      </p>
      <h2 className="font-heading text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
        {title} <span className="text-brand">{highlight}</span>
      </h2>
      {/* The paragraph shows only if "text" is given */}
      {text && <p className="mt-4 text-base text-white/70 sm:text-lg">{text}</p>}
    </motion.div>
  );
}

export default SectionTitle;