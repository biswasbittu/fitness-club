import { Link, useParams } from "react-router"; // useParams reads the :id from the URL
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";
import PageHeader from "../components/PageHeader/PageHeader";
import Container from "../components/Container/Container";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import ClassCard from "../components/PopularClasses/classCard";
import { trainers } from "../Data/trainersData";
import { classes } from "../components/PopularClasses/classesData";

function TrainerDetails() {
  const { id } = useParams(); // for /trainers/3, id is the text "3"
  const trainer = trainers.find((t) => t.id === Number(id)); // Number() turns "3" into 3

  // If nobody matches (for example /trainers/99), show a friendly message
  if (!trainer) {
    return (
      <section className="flex min-h-screen items-center justify-center px-4 pt-24 text-center">
        <div>
          <h1 className="font-heading text-5xl font-bold uppercase">
            Trainer <span className="text-brand">Not Found</span>
          </h1>
          <Link
            to="/trainers"
            className="mt-8 inline-block rounded-full bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Back to Trainers
          </Link>
        </div>
      </section>
    );
  }

  // Classes taught by this trainer (names must match in both data files)
  const trainerClasses = classes.filter((c) => c.trainer === trainer.name);

  // Three small number boxes
  const stats = [
    { value: `${trainer.experience}+`, label: "Years Experience" },
    { value: `${trainer.clients}+`, label: "Happy Clients" },
    { value: trainerClasses.length, label: "Classes" },
  ];

  return (
    <div>
      <PageHeader title="Trainer" highlight="Profile" />

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          {/* 1 column on mobile and tablet, 2 columns from lg up */}
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            {/* LEFT: photo. max-w-md keeps it from getting too big on tablets */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-white/10 lg:max-w-none"
            >
              <img
                src={trainer.image}
                alt={trainer.name}
                className="aspect-[3/4] w-full object-cover"
              />
            </motion.div>

            {/* RIGHT: details */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">
                {trainer.role}
              </p>
              <h2 className="mt-2 font-heading text-5xl font-bold uppercase sm:text-6xl">
                {trainer.name}
              </h2>
              <p className="mt-5 text-base text-white/70 sm:text-lg">{trainer.bio}</p>

              {/* Number boxes: always 3 in a row */}
              <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-surface-2 p-3 text-center sm:p-5"
                  >
                    <p className="font-heading text-3xl font-bold text-brand sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-white/60 sm:text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Specialty tags */}
              <h3 className="mt-8 font-heading text-xl font-semibold uppercase">
                Specialties
              </h3>
              <div className="mt-3 flex flex-wrap gap-3">
                {trainer.specialties.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-sm font-medium text-brand"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Buttons: stacked on mobile, side by side from sm up */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/contact"
                  className="w-full rounded-full bg-brand px-8 py-3 text-center font-semibold text-white transition-colors hover:bg-brand-dark sm:w-auto"
                >
                  Book a Session
                </Link>
                <Link
                  to="/trainers"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3 font-semibold text-white transition-colors hover:border-brand hover:text-brand sm:w-auto"
                >
                  <FaArrowLeft /> All Trainers
                </Link>
              </div>
            </motion.div>
          </div>

          {/* This trainer's classes: shown only if there is at least one */}
          {trainerClasses.length > 0 && (
            <div className="mt-16 sm:mt-20">
              <SectionTitle
                label="Classes"
                title="Classes By"
                highlight={trainer.name.split(" ")[0]} // first name only
              />
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {trainerClasses.map((item, index) => (
                  <ClassCard key={item.id} item={item} index={index} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}

export default TrainerDetails;