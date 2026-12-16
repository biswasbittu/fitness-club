import { Link, useParams } from "react-router"; // useParams reads the :id from the URL
import { motion } from "framer-motion";
import { FaArrowLeft, FaCheck } from "react-icons/fa";

// ===== IMPORTS FROM YOUR OWN FOLDERS =====
// The paths below may be different in your folders. If any line is red,
// delete it, put the cursor on the red name in the code, press Ctrl + . and choose "Add import".




// import { classes } from "../data/classesData";
// import { trainers } from "../data/trainersData";
import Container from "../Container/Container";
import PageHeader from "../PageHeader/PageHeader";
import ClassCard from "./classCard";
import SectionTitle from "../SectionTitle/SectionTitle";
import { classes } from "./classesData";
import { trainers } from "../../Data/trainersData";
// ==========================================

function ClassDetails() {
  const { id } = useParams(); // for /classes/3, id is the text "3"
  const item = classes.find((c) => c.id === Number(id)); // Number() turns "3" into 3

  // If no class matches (for example /classes/99), show a friendly message
  if (!item) {
    return (
      <section className="flex min-h-screen items-center justify-center px-4 pt-24 text-center">
        <div>
          <h1 className="font-heading text-5xl font-bold uppercase">
            Class <span className="text-brand">Not Found</span>
          </h1>
          <Link
            to="/classes"
            className="mt-8 inline-block rounded-full bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Back to Classes
          </Link>
        </div>
      </section>
    );
  }

  // Find this class's trainer (to link to the trainer's page)
  const trainer = trainers.find((t) => t.name === item.trainer);

  // Other classes of the same category (not this one), max 4
  const similar = classes
    .filter((c) => c.category === item.category && c.id !== item.id)
    .slice(0, 4);

  // Small info boxes
  const info = [
    { label: "Duration", value: item.time },
    { label: "Level", value: item.level },
    { label: "Calories", value: `${item.calories} kcal` },
  ];

  return (
    <div>
      <PageHeader title="Class" highlight="Details" />

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          {/* 1 column on mobile and tablet, 2 columns from lg up */}
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            {/* LEFT: image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="overflow-hidden rounded-2xl border border-white/10"
            >
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </motion.div>

            {/* RIGHT: details */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                {item.category}
              </span>
              <h2 className="mt-3 font-heading text-5xl font-bold uppercase sm:text-6xl">
                {item.title}
              </h2>

              {/* Trainer: a link to the trainer's page if we found one */}
              <p className="mt-3 text-white/70">
                Trainer:{" "}
                {trainer ? (
                  <Link
                    to={`/trainers/${trainer.id}`}
                    className="font-semibold text-brand hover:underline"
                  >
                    {item.trainer}
                  </Link>
                ) : (
                  <span className="font-semibold text-brand">{item.trainer}</span>
                )}
              </p>

              <p className="mt-5 text-base text-white/70 sm:text-lg">{item.description}</p>

              {/* Info boxes: always 3 in a row */}
              <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                {info.map((box) => (
                  <div
                    key={box.label}
                    className="rounded-xl border border-white/10 bg-surface-2 p-3 text-center sm:p-5"
                  >
                    <p className="font-heading text-xl font-bold text-brand sm:text-3xl">
                      {box.value}
                    </p>
                    <p className="mt-1 text-xs text-white/60 sm:text-sm">{box.label}</p>
                  </div>
                ))}
              </div>

              {/* Weekly schedule */}
              <h3 className="mt-8 font-heading text-xl font-semibold uppercase">
                Weekly Schedule
              </h3>
              <div className="mt-3 flex flex-wrap gap-3">
                {item.schedule.map((slot) => (
                  <div
                    key={slot.day}
                    className="rounded-xl border border-white/10 bg-surface-2 px-4 py-2 text-center"
                  >
                    <p className="font-semibold text-brand">{slot.day}</p>
                    <p className="text-sm text-white/70">{slot.time}</p>
                  </div>
                ))}
              </div>

              {/* Benefits list */}
              <h3 className="mt-8 font-heading text-xl font-semibold uppercase">
                Benefits
              </h3>
              <ul className="mt-3 space-y-2">
                {item.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-white/80">
                    <FaCheck className="mt-1 shrink-0 text-sm text-brand" />
                    {benefit}
                  </li>
                ))}
              </ul>

              {/* Buttons: stacked on mobile, side by side from sm up */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/contact"
                  className="w-full rounded-full bg-brand px-8 py-3 text-center font-semibold text-white transition-colors hover:bg-brand-dark sm:w-auto"
                >
                  Book This Class
                </Link>
                <Link
                  to="/classes"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3 font-semibold text-white transition-colors hover:border-brand hover:text-brand sm:w-auto"
                >
                  <FaArrowLeft /> All Classes
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Similar classes: shown only if there are any */}
          {similar.length > 0 && (
            <div className="mt-16 sm:mt-20">
              <SectionTitle label="More Like This" title="Similar" highlight="Classes" />
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {similar.map((c, index) => (
                  <ClassCard key={c.id} item={c} index={index} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}

export default ClassDetails;