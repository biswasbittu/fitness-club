import { useState } from "react"; // to remember which filter is selected
import PageHeader from "../components/PageHeader/PageHeader";
import Container from "../components/Container/Container";
import ClassCard from "../components/PopularClasses/classCard";
import { classes } from "../components/PopularClasses/classesData";

// Build the filter list automatically from the data: "All" + every category once.
// new Set(...) removes duplicates.
const categories = ["All", ...new Set(classes.map((item) => item.category))];

const Classes = () => {
    const [selected, setSelected] = useState("All"); // currently selected filter

  // If "All" show everything, otherwise keep only classes of the selected category
  const filteredClasses =
    selected === "All"
      ? classes
      : classes.filter((item) => item.category === selected);

    return (
        <div>
      <PageHeader
        title="Our"
        highlight="Classes"
        text="Find the perfect class for your goals and filter by category."
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          {/* Filter buttons: wrap to the next line on small screens */}
          <div className="mb-10 flex flex-wrap justify-center gap-3 sm:mb-14">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelected(category)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors sm:px-6 sm:text-base ${
                  selected === category
                    ? "bg-brand text-white" // selected button: solid orange
                    : "border border-white/20 text-white/80 hover:border-brand hover:text-brand"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* 1 column on mobile, 2 on tablet (sm), 4 on large screens (xl).
              key={selected} restarts the card animation every time the filter changes */}
          <div
            key={selected}
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
          >
            {filteredClasses.map((item, index) => (
              <ClassCard key={item.id} item={item} index={index} />
            ))}
          </div>

          {/* Message if nothing matches (safety for later, when data comes from the database) */}
          {filteredClasses.length === 0 && (
            <p className="text-center text-white/60">No classes found.</p>
          )}
        </Container>
      </section>
    </div>
    );
};

export default Classes;