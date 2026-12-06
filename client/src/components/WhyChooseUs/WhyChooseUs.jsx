import { motion } from "framer-motion";
import { FaDumbbell, FaUserTie, FaClock, FaHeartbeat } from "react-icons/fa"; // icons for the cards
import Container from "../Container/Container";
import SectionTitle from "../SectionTitle/SectionTitle";

const features = [
  {
    icon: FaDumbbell,
    title: "Modern Equipment",
    text: "Latest machines and free weights for every kind of workout.",
  },
  {
    icon: FaUserTie,
    title: "Expert Trainers",
    text: "Certified coaches who build a plan that fits your goals.",
  },
  {
    icon: FaClock,
    title: "Flexible Timings",
    text: "Open early till late, so you can train whenever you want.",
  },
  {
    icon: FaHeartbeat,
    title: "Healthy Lifestyle",
    text: "Diet guidance and wellness support for lasting results.",
  },
];


const WhyChooseUs = () => {
    return (
         <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionTitle
          label="Why Choose Us"
          title="Train With The"
          highlight="Best"
          text="Everything you need to reach your fitness goals, all under one roof."
        />

        {/* 1 column on mobile, 2 on tablet (sm), 4 on laptop (lg) */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon; // capital "I" so React treats it as a component
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }} // cards appear one after another
                // hover: card lifts up a little and the border turns orange
                className="group rounded-2xl border border-white/10 bg-surface-2 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-brand sm:p-8"
              >
                {/* Icon circle: becomes solid orange on hover */}
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand/15 text-2xl text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon />
                </div>
                <h3 className="font-heading text-2xl font-semibold uppercase">
                  {feature.title}
                </h3>
                <p className="mt-3 text-white/70">{feature.text}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
    );
};

export default WhyChooseUs;