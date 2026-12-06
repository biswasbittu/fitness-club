import { Link } from "react-router";
import { motion } from "framer-motion";

// Poster images (change the file name if yours is .png or .webp)
import joinImg from "../../assets/join_now_deadlift.jpg";
import bookImg from "../../assets/book_a_session.jpg";

// Change the text here. "from" decides which side the poster slides in from.
const posters = [
  {
    image: joinImg,
    label: "Join The Mega Fitness Mela",
    before: "Join",
    highlight: "Now",
    button: "Ask Now",
    link: "/contact",
    from: -80, // slides in from the left
  },
  {
    image: bookImg,
    label: "Get Into Shape, Now!",
    before: "Book A",
    highlight: "Session",
    button: "Book Now",
    link: "/contact",
    from: 80, // slides in from the right
  },
];
const PosterBanner = () => {
    return (
       // No Container here: posters touch both screen edges, like a full-width banner.
    // 1 column on mobile, 2 columns from md (tablet) up
    <section className="grid md:grid-cols-2 mt-4">
      {posters.map((poster) => (
        <motion.div
          key={poster.label}
          initial={{ opacity: 0, x: poster.from }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          // "group" lets the image zoom when the mouse is over the poster
          className="group relative flex min-h-[320px] items-center justify-center overflow-hidden sm:min-h-[380px] lg:min-h-[440px]"
        >
          <img
            src={poster.image}
            alt={poster.label}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Dark layer so the text is easy to read */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Poster text */}
          <div className="relative z-10 px-6 py-10 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/80 sm:text-sm">
              {poster.label}
            </p>
            <h2 className="font-heading text-4xl font-bold uppercase sm:text-5xl lg:text-6xl">
              {poster.before} <span className="text-brand">{poster.highlight}</span>
            </h2>
            <Link
              to={poster.link}
              className="mt-6 inline-block rounded-full bg-brand px-8 py-3 font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-dark"
            >
              {poster.button}
            </Link>
          </div>
        </motion.div>
      ))}
    </section>
    );
};

export default PosterBanner;