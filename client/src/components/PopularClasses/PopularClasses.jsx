import { Link } from "react-router";
import Container from "../Container/Container";
import SectionTitle from "../SectionTitle/SectionTitle";
import ClassCard from "./classCard"; // our reusable card
import { classes } from "./classesData"; // the shared list

function PopularClasses() {
  // Home shows only the first 4 classes
  const popular = classes.slice(0, 4);

  return (
    <section className="bg-surface-2 py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionTitle
          label="Our Classes"
          title="Popular"
          highlight="Classes"
          text="Pick a class that matches your energy and your goals."
        />

        {/* 1 column on mobile, 2 on tablet (sm), 4 on large screens (xl) */}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {popular.map((item, index) => (
            <ClassCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* Goes to the full Classes page (we build it in the next task) */}
        <div className="mt-12 text-center">
          <Link
            to="/classes"
            className="inline-block rounded-full bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            View All Classes
          </Link>
        </div>
      </Container>
    </section>
  );
}

export default PopularClasses;