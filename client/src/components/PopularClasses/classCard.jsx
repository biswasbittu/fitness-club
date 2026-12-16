import { Link } from "react-router";
import { motion } from "framer-motion";
import { FaClock, FaUser } from "react-icons/fa";

// One class card. "item" is one object from the classes list, "index" is its position.
function ClassCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.15 }}
      // "relative" is needed so the invisible link below can cover the whole card
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface transition-colors duration-300 hover:border-brand"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          {item.category}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="font-heading text-2xl font-semibold uppercase">
          {item.title}
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
          <span className="flex items-center gap-2">
            <FaUser className="text-brand" /> {item.trainer}
          </span>
          <span className="flex items-center gap-2">
            <FaClock className="text-brand" /> {item.time}
          </span>
        </div>
      </div>

      {/* Invisible link covering the whole card: a click anywhere opens the details page */}
      <Link
        to={`/classes/${item.id}`}
        aria-label={`View details of ${item.title}`}
        className="absolute inset-0 z-10"
      />
    </motion.div>
  );
}

export default ClassCard;