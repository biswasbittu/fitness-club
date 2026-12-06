// Currency symbol used everywhere. Change it here only (for example "₹" or "৳").
export const currency = "$";

// One list for all plans. "monthly" and "yearly" are the two prices.
// "popular: true" highlights that card. Later this can come from MongoDB.
export const plans = [
  {
    id: 1,
    name: "Basic",
    monthly: 29,
    yearly: 290,
    popular: false,
    features: ["Access to gym floor", "Locker room access", "2 group classes per week", "Free fitness assessment"],
  },
  {
    id: 2,
    name: "Standard",
    monthly: 59,
    yearly: 590,
    popular: true,
    features: ["Everything in Basic", "Unlimited group classes", "1 personal training session", "Diet guidance"],
  },
  {
    id: 3,
    name: "Premium",
    monthly: 99,
    yearly: 990,
    popular: false,
    features: ["Everything in Standard", "Unlimited personal training", "Sauna and steam access", "Priority class booking"],
  },
];