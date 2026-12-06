import { useState } from 'react';
import { Link } from "react-router";
import { motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";
import Container from "../Container/Container";
import SectionTitle from "../SectionTitle/SectionTitle";
import { plans, currency } from "../../Data/pricingdata";
const Pricing = () => {
     // false = Monthly, true = Yearly
  const [isYearly, setIsYearly] = useState(false);
    return (
         <section className="bg-surface-2 py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionTitle
          label="Pricing Plans"
          title="Choose Your"
          highlight="Plan"
          text="Simple plans with no hidden fees. Cancel or change anytime."
        />

        {/* Monthly / Yearly toggle */}
        <div className="mb-12 flex items-center justify-center gap-3 sm:gap-4">
          <span className={`text-sm font-medium sm:text-base ${!isYearly ? "text-white" : "text-white/50"}`}>
            Monthly
          </span>

          {/* The switch: the round knob slides left or right */}
          <button
            onClick={() => setIsYearly(!isYearly)}
            aria-label="Switch between monthly and yearly billing"
            className="relative h-8 w-14 rounded-full bg-white/15 transition-colors hover:bg-white/25"
          >
            <span
              className={`absolute top-1 h-6 w-6 rounded-full bg-brand transition-all duration-300 ${
                isYearly ? "left-7" : "left-1"
              }`}
            />
          </button>

          <span className={`text-sm font-medium sm:text-base ${isYearly ? "text-white" : "text-white/50"}`}>
            Yearly
          </span>
          <span className="rounded-full bg-brand/20 px-3 py-1 text-xs font-semibold text-brand">
            2 months free
          </span>
        </div>

        {/* 1 column (centered, limited width) until laptop, then 3 columns */}
        <div className="mx-auto grid max-w-md gap-6 lg:max-w-none lg:grid-cols-3 lg:items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative rounded-2xl border bg-surface p-6 sm:p-8 ${
                plan.popular
                  ? "border-brand lg:scale-105" // popular card: orange border, a little bigger on laptop
                  : "border-white/10"
              }`}
            >
              {/* "Most Popular" badge */}
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  Most Popular
                </span>
              )}

              <h3 className="font-heading text-2xl font-semibold uppercase">
                {plan.name}
              </h3>

              {/* Price: key={isYearly} makes it fade in again whenever the toggle changes */}
              <motion.p
                key={isYearly}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 flex items-end gap-1"
              >
                <span className="font-heading text-5xl font-bold text-brand sm:text-6xl">
                  {currency}
                  {isYearly ? plan.yearly : plan.monthly}
                </span>
                <span className="pb-2 text-white/60">
                  /{isYearly ? "year" : "month"}
                </span>
              </motion.p>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-white/80">
                    <FaCheck className="mt-1 shrink-0 text-sm text-brand" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Popular plan gets a solid button, others get an outline button */}
              <Link
                to="/login"
                className={`mt-8 block rounded-full px-6 py-3 text-center font-semibold transition-colors ${
                  plan.popular
                    ? "bg-brand text-white hover:bg-brand-dark"
                    : "border border-white/30 text-white hover:border-brand hover:text-brand"
                }`}
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
    );
};

export default Pricing;