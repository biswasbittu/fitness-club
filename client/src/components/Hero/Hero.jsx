import { useRef, useState } from "react"; // useRef = holds the Swiper so our arrow buttons can control it
import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"; // arrow icons
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import Container from "../Container/Container";

// Hero images (change the file name if yours is .png or .webp)
import hero1 from "../../assets/h1.jpg";
import hero2 from "../../assets/h2.jpg";
import hero3 from "../../assets/h3.jpg";
import hero4 from "../../assets/h4.png";

// Image motion styles: how the image moves slowly while its slide is active
const motions = {
  zoomIn: "scale-100 group-[.swiper-slide-active]:scale-110",
  zoomOut: "scale-125 group-[.swiper-slide-active]:scale-100",
  panLeft: "scale-125 translate-x-[3%] group-[.swiper-slide-active]:-translate-x-[3%]",
  panRight: "scale-125 -translate-x-[3%] group-[.swiper-slide-active]:translate-x-[3%]",
};

// Text animation styles: how the text enters. Every style has "hidden" (start) and "visible" (end)
const textAnimations = {
  up: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  },
  left: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
  },
  right: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
  },
  zoom: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
  },
};

// Parent animation: shows its children one after another
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

// Each slide has its own image, focus point, image motion, text animation and text.
// focus = which part of the image stays visible on small screens (object-[X%_Y%] = horizontal and vertical position)
const slides = [
  {
    image: hero1,
    focus: "object-[70%_center] md:object-center", // keep right side on mobile, center on tablet and up
    motion: motions.zoomIn,
    animation: "up",
    label: "Welcome to Fitness Club",
    before: "Build Your",
    highlight: "Strongest",
    after: "Self",
    text: "Expert trainers, powerful classes and a community that keeps you going.",
  },
  {
    image: hero2,
    focus: "object-center",
    motion: motions.panLeft,
    animation: "left",
    label: "Train Like a Pro",
    before: "Push Past",
    highlight: "Every",
    after: "Limit",
    text: "Modern equipment and personal guidance to take your workouts further.",
  },
  {
    image: hero3,
    focus: "object-[30%_center] md:object-center", // keep left side on mobile
    motion: motions.zoomOut,
    animation: "zoom",
    label: "Start Today",
    before: "Your Journey",
    highlight: "Begins",
    after: "Here",
    text: "Flexible plans, friendly trainers and results you can feel.",
  },
  {
    image: hero4,
    focus: "object-[60%_center] md:object-center",
    motion: motions.panRight,
    animation: "right",
    label: "Stronger Together",
    before: "Join The",
    highlight: "Fitness",
    after: "Family",
    text: "Group classes, real motivation and a gym that feels like home.",
  },
];

function Hero() {
  const swiperRef = useRef(null); // will hold the Swiper after it loads
  const [active, setActive] = useState(0); // number of the visible slide
  const slide = slides[active];

  // Shared style for both arrow buttons (small on mobile, bigger from md up)
  const arrowClass =
    "absolute top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm text-white backdrop-blur-md transition-colors hover:bg-brand md:h-12 md:w-12 md:text-base";

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Image slider fills the whole section */}
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        loop={true}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        onSwiper={(swiper) => (swiperRef.current = swiper)} // save the Swiper for the arrow buttons
        onSlideChange={(swiper) => setActive(swiper.realIndex)}
        style={{ "--swiper-pagination-color": "#ff5a1f" }}
        className="absolute inset-0 h-full w-full"
      >
        {slides.map((s, index) => (
          <SwiperSlide key={index} className="group overflow-hidden">
            <img
              src={s.image}
              alt={s.label}
              // object-cover fills the area, s.focus picks the visible part, s.motion moves it slowly
              className={`h-full w-full object-cover ${s.focus} ${s.motion} transition-transform duration-[8000ms] ease-out`}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Dark layer: even dark on mobile (text is centered), left-to-right gradient from lg up */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-black/60 lg:bg-transparent lg:bg-linear-to-r lg:from-black/80 lg:via-black/50 lg:to-black/20" />

      {/* Arrow buttons on both sides */}
      <button
        onClick={() => swiperRef.current?.slidePrev()}
        className={`${arrowClass} left-2 sm:left-4 lg:left-6`}
        aria-label="Previous slide"
      >
        <FaChevronLeft />
      </button>
      <button
        onClick={() => swiperRef.current?.slideNext()}
        className={`${arrowClass} right-2 sm:right-4 lg:right-6`}
        aria-label="Next slide"
      >
        <FaChevronRight />
      </button>

      {/* Text layer */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center pt-20">
        <Container>
          {/* key={active} restarts the animation on every slide change */}
          <motion.div
            key={active}
            variants={container}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-3xl px-8 text-center sm:px-12 lg:mx-0 lg:px-16 lg:text-left"
          >
            <motion.p
              variants={textAnimations[slide.animation]}
              className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-brand sm:text-base"
            >
              {slide.label}
            </motion.p>

            <motion.h1
              variants={textAnimations[slide.animation]}
              className="font-heading text-5xl font-bold uppercase leading-tight sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              {slide.before} <span className="text-brand">{slide.highlight}</span>{" "}
              {slide.after}
            </motion.h1>

            <motion.p
              variants={textAnimations[slide.animation]}
              className="mx-auto mt-6 max-w-xl text-base text-white/80 sm:text-lg lg:mx-0 lg:text-xl"
            >
              {slide.text}
            </motion.p>

            <motion.div
              variants={textAnimations[slide.animation]}
              className="pointer-events-auto mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Link
                to="/login"
                className="w-full rounded-full bg-brand px-8 py-3 text-center font-semibold text-white transition-colors hover:bg-brand-dark sm:w-auto"
              >
                Join Now
              </Link>
              <Link
                to="/classes"
                className="w-full rounded-full border border-white/30 px-8 py-3 text-center font-semibold text-white transition-colors hover:border-brand hover:text-brand sm:w-auto"
              >
                View Classes
              </Link>
            </motion.div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}

export default Hero;