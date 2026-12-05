import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion"; // animate = counts numbers, useInView = detects scrolling into view
import Container from "../Container/Container";

// Numbers shown in the section (change them to your real numbers later)
const stats = [
  { value: 1200, suffix: "+", label: "Active Members" },
  { value: 25, suffix: "+", label: "Expert Trainers" },
  { value: 40, suffix: "+", label: "Weekly Classes" },
  { value: 10, suffix: "", label: "Years of Experience" },
];

// Counter: counts from 0 up to "value" when it becomes visible on screen
function Counter({ value, suffix }) {
  const ref = useRef(null); // points to the number on the page
  const isInView = useInView(ref, { once: true, margin: "-50px" }); // true once, when scrolled into view
  const [count, setCount] = useState(0); // the number currently shown

  useEffect(() => {
    if (!isInView) return; // do nothing until the number is visible

    // animate(from, to, options): runs for 2 seconds, updating count on every step
    const controls = animate(0, value, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (latest) => setCount(Math.round(latest)),
    });

    return () => controls.stop(); // clean up if the component disappears
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const Status = () => {
    return (
        <section className="border-y border-white/10 bg-surface-2 py-12 sm:py-16">
      <Container>
        {/* 2 columns on mobile, 4 columns from lg (1024px) up */}
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-4xl font-bold text-brand sm:text-5xl xl:text-6xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm uppercase tracking-wider text-white/70 sm:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
    );
};

export default Status;