import { Link } from "react-router";
import { motion } from "framer-motion";
import Container from "../components/Container/Container"; // "../" = go up from pages, then into components

// Shown when the URL does not match any route
function NotFound() {
  return (
    // min-h-screen + flex centers the content. pt-24 leaves space for the fixed Navbar
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pb-16 pt-24">
      {/* Decorative orange glow behind the text */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-3xl sm:h-96 sm:w-96" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          {/* Big "404" number: size grows with the screen */}
          <h1 className="font-heading text-8xl font-bold text-brand sm:text-9xl lg:text-[12rem] lg:leading-none">
            404
          </h1>

          <h2 className="mt-4 font-heading text-3xl font-bold uppercase sm:text-4xl lg:text-5xl">
            Page Not Found
          </h2>

          <p className="mt-4 text-base text-white/70 sm:text-lg">
            Looks like this page skipped leg day and went missing. The page you
            are looking for does not exist or has been moved.
          </p>

          {/* Buttons: stacked on mobile, side by side from sm up */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/"
              className="w-full rounded-full bg-brand px-8 py-3 text-center font-semibold text-white transition-colors hover:bg-brand-dark sm:w-auto"
            >
              Back to Home
            </Link>
            <Link
              to="/contact"
              className="w-full rounded-full border border-white/30 px-8 py-3 text-center font-semibold text-white transition-colors hover:border-brand hover:text-brand sm:w-auto"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default NotFound;
