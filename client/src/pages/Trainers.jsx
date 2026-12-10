import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader/PageHeader";
import Container from "../components/Container/Container";
import TrainerCard from "../components/Tranier/TrainerCard";
import { trainers } from "../Data/trainersData"; // the same list the Home slider uses

const Trainers = () => {
    return (
         <div>
      <PageHeader
        title="Our"
        highlight="Trainers"
        text="Meet the certified coaches who will guide you at every step."
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          {/* 1 column on mobile, 2 on tablet (sm), 3 on laptop (lg), 4 on large screens (xl) */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {trainers.map((trainer, index) => (
              // TrainerCard has no animation inside, so we animate it here
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (index % 4) * 0.15 }}
              >
                <TrainerCard trainer={trainer} />
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </div>
    );
};

export default Trainers;