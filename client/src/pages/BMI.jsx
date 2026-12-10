import { useState } from "react"; // to remember inputs, result and error
import { motion } from "framer-motion";
import Container from "../components/Container/Container";
import PageHeader from "../components/PageHeader/PageHeader";

// The four BMI categories. "width" is the share of the colored scale bar (BMI 10 to 40 = 30 units).
const categories = [
  { name: "Underweight", range: "Below 18.5", bar: "bg-blue-400", text: "text-blue-400", width: 28.3, tip: "A little more nutritious food and strength training can help you build up." },
  { name: "Normal", range: "18.5 - 24.9", bar: "bg-green-500", text: "text-green-500", width: 21.7, tip: "Great job! Keep up your balanced diet and regular workouts." },
  { name: "Overweight", range: "25 - 29.9", bar: "bg-yellow-400", text: "text-yellow-400", width: 16.7, tip: "Regular cardio, strength training and mindful eating can bring you back on track." },
  { name: "Obese", range: "30 and above", bar: "bg-red-500", text: "text-red-500", width: 33.3, tip: "Start small and stay consistent. A trainer and a doctor can guide you safely." },
];

// Pick the category index from the BMI value
function getCategoryIndex(bmi) {
  if (bmi < 18.5) return 0;
  if (bmi < 25) return 1;
  if (bmi < 30) return 2;
  return 3;
}
const BMI = () => {
     const [height, setHeight] = useState(""); // in cm
  const [weight, setWeight] = useState(""); // in kg
  const [bmi, setBmi] = useState(null); // null = not calculated yet
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading when the form is submitted

    const h = parseFloat(height);
    const w = parseFloat(weight);

    // Check that both are numbers and in a sensible range
    if (isNaN(h) || isNaN(w) || h < 50 || h > 260 || w < 10 || w > 400) {
      setError("Please enter a height between 50 and 260 cm and a weight between 10 and 400 kg.");
      setBmi(null);
      return;
    }

    setError("");
    const heightInMeters = h / 100; // cm to m
    const result = w / (heightInMeters * heightInMeters); // BMI formula
    setBmi(Number(result.toFixed(1))); // keep one decimal place
  };

  const handleReset = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setError("");
  };

  // Only calculated when a result exists
  const category = bmi !== null ? categories[getCategoryIndex(bmi)] : null;

  // Marker position on the scale: BMI 10 = 0%, BMI 40 = 100% (kept inside 0 to 100)
  const markerPosition = bmi !== null ? Math.min(Math.max(((bmi - 10) / 30) * 100, 0), 100) : 0;

  // Shared style for both input boxes
  const inputClass =
    "w-full rounded-xl border border-white/15 bg-surface px-4 py-3 text-white placeholder-white/40 outline-none transition-colors focus:border-brand";

    return (
        <div>
      <PageHeader
        title="BMI"
        highlight="Calculator"
        text="Check your Body Mass Index in seconds and see where you stand."
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          {/* 1 column on mobile and tablet, 2 columns from lg (laptop) up */}
          <div className="grid gap-8 lg:grid-cols-2">
            {/* LEFT: input form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-white/10 bg-surface-2 p-6 sm:p-8"
            >
              <h2 className="font-heading text-3xl font-bold uppercase">
                Enter Your <span className="text-brand">Details</span>
              </h2>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="height" className="mb-2 block text-sm font-medium text-white/80">
                    Height (cm)
                  </label>
                  <input
                    id="height"
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="e.g. 170"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="weight" className="mb-2 block text-sm font-medium text-white/80">
                    Weight (kg)
                  </label>
                  <input
                    id="weight"
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 65"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Error message appears only when "error" has text */}
              {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

              {/* Buttons: stacked on mobile, side by side from sm up */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="w-full rounded-full bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-dark sm:w-auto"
                >
                  Calculate BMI
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full rounded-full border border-white/30 px-8 py-3 font-semibold text-white transition-colors hover:border-brand hover:text-brand sm:w-auto"
                >
                  Reset
                </button>
              </div>
            </motion.form>

            {/* RIGHT: result */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-white/10 bg-surface-2 p-6 sm:p-8"
            >
              <h2 className="font-heading text-3xl font-bold uppercase">
                Your <span className="text-brand">Result</span>
              </h2>

              {bmi === null ? (
                // Before calculating
                <p className="mt-6 text-white/60">
                  Fill in your height and weight, then press Calculate to see your BMI here.
                </p>
              ) : (
                // key={bmi} replays the animation every time the result changes
                <motion.div
                  key={bmi}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="mt-6"
                >
                  <p className={`font-heading text-7xl font-bold sm:text-8xl ${category.text}`}>
                    {bmi}
                  </p>
                  <p className={`mt-1 text-xl font-semibold uppercase tracking-wide ${category.text}`}>
                    {category.name}
                  </p>
                  <p className="mt-3 text-white/70">{category.tip}</p>
                </motion.div>
              )}

              {/* Colored scale bar. Each segment's width matches its BMI range */}
              <div className="mt-8">
                <div className="relative">
                  <div className="flex h-3 overflow-hidden rounded-full">
                    {categories.map((c) => (
                      <div key={c.name} className={c.bar} style={{ width: `${c.width}%` }} />
                    ))}
                  </div>

                  {/* Marker: moves smoothly to the BMI position */}
                  {bmi !== null && (
                    <div
                      className="absolute -top-1 h-5 w-1 -translate-x-1/2 rounded bg-white shadow transition-all duration-700"
                      style={{ left: `${markerPosition}%` }}
                    />
                  )}
                </div>

                <div className="mt-2 flex justify-between text-xs text-white/50">
                  <span>10</span>
                  <span>18.5</span>
                  <span>25</span>
                  <span>30</span>
                  <span>40</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Category table: 1 column on mobile, 2 on tablet (sm), 4 on large screens (xl) */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {categories.map((c) => (
              <div key={c.name} className="rounded-xl border border-white/10 bg-surface-2 p-5">
                <div className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full ${c.bar}`} />
                  <h3 className="font-heading text-xl font-semibold uppercase">{c.name}</h3>
                </div>
                <p className="mt-2 text-white/60">BMI {c.range}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-white/50">
            BMI is only a general guide and does not consider muscle mass or body type. For personal advice, talk to a doctor or one of our trainers.
          </p>
        </Container>
      </section>
    </div>
    );
};

export default BMI;