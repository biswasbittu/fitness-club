import { Link } from "react-router";
import { motion } from "framer-motion";
import Container from "../Container/Container";

// Top banner for inner pages: big title + small "Home / Page" path
const PageHeader = ({ title, highlight, text }) => {
    return (
         // pt-32 leaves space for the fixed Navbar
    <section className="relative overflow-hidden border-b border-white/10 bg-surface-2 pb-12 pt-32 sm:pb-16 sm:pt-40">
      {/* Decorative orange glow */}
      <div className="absolute left-1/2 top-0 -z-0 h-64 w-64 -translate-x-1/2 rounded-full bg-brand/20 blur-3xl sm:h-80 sm:w-80" />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <h1 className="font-heading text-5xl font-bold uppercase sm:text-6xl lg:text-7xl">
            {title} <span className="text-brand">{highlight}</span>
          </h1>

          {text && <p className="mt-4 text-base text-white/70 sm:text-lg">{text}</p>}

          {/* Small path: Home / Page name */}
          <p className="mt-6 text-sm uppercase tracking-widest text-white/60">
            <Link to="/" className="transition-colors hover:text-brand">
              Home
            </Link>{" "}
            / <span className="text-brand">{title} {highlight}</span>
          </p>
        </motion.div>
      </Container>
    </section>
    );
};

export default PageHeader;