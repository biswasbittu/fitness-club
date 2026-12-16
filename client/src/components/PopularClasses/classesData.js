
import yoga from "../../assets/youga_card.jpeg";
import crossfit from "../../assets/crossfit_card.jpg";;
import boxing from "../../assets/boxing_card.jpg";
import cardio from "../../assets/cardio_card (1).jpg";

// Extra info added to every class: description, level, calories, schedule and benefits.
// Keep the image variables (yoga, crossfit, boxing, cardio) exactly as they are imported above.
export const classes = [
  {
    id: 1, image: yoga, category: "Wellness", title: "Power Yoga", trainer: "Sylvia Holt", time: "60 min",
    level: "All Levels", calories: 300,
    description: "A flowing yoga session that builds strength, balance and flexibility while calming the mind. Suitable for beginners and experienced students.",
    schedule: [{ day: "Mon", time: "6:30 AM" }, { day: "Wed", time: "6:30 AM" }, { day: "Fri", time: "6:30 AM" }],
    benefits: ["Better flexibility and posture", "Lower stress levels", "Stronger core and legs"],
  },
  {
    id: 2, image: crossfit, category: "Strength", title: "CrossFit", trainer: "Ollie Allen", time: "45 min",
    level: "Intermediate", calories: 550,
    description: "High-intensity functional training that mixes lifting, gymnastics and conditioning. Every workout is scaled to your fitness level.",
    schedule: [{ day: "Tue", time: "7:00 AM" }, { day: "Thu", time: "7:00 AM" }, { day: "Sat", time: "8:00 AM" }],
    benefits: ["Full-body strength", "Improved endurance", "Burns a lot of calories"],
  },
  {
    id: 3, image: boxing, category: "Combat", title: "Boxing", trainer: "Carrie Smith", time: "50 min",
    level: "Beginner", calories: 500,
    description: "Learn punching technique, footwork and defence through pad work and bag drills. A great workout and a great stress reliever.",
    schedule: [{ day: "Mon", time: "6:00 PM" }, { day: "Wed", time: "6:00 PM" }, { day: "Fri", time: "6:00 PM" }],
    benefits: ["Better coordination", "Strong shoulders and core", "Confidence and focus"],
  },
  {
    id: 4, image: cardio, category: "Cardio", title: "Cardio Blast", trainer: "Sylvia Holt", time: "40 min",
    level: "All Levels", calories: 450,
    description: "An energetic mix of intervals and dance-style moves to raise your heart rate and keep workouts fun.",
    schedule: [{ day: "Tue", time: "6:00 PM" }, { day: "Thu", time: "6:00 PM" }, { day: "Sun", time: "8:00 AM" }],
    benefits: ["Healthier heart", "Higher stamina", "Fat burning"],
  },
  {
    id: 5, image: yoga, category: "Wellness", title: "Meditation Flow", trainer: "Carrie Smith", time: "30 min",
    level: "Beginner", calories: 120,
    description: "Slow breathing, gentle stretches and guided meditation to reset your mind after a long day.",
    schedule: [{ day: "Sat", time: "7:00 AM" }, { day: "Sun", time: "7:00 AM" }],
    benefits: ["Calmer mind", "Better sleep", "Less tension"],
  },
  {
    id: 6, image: crossfit, category: "Strength", title: "Powerlifting", trainer: "Ollie Allen", time: "60 min",
    level: "Advanced", calories: 400,
    description: "Focus on the squat, bench press and deadlift with expert coaching on form, safety and progression.",
    schedule: [{ day: "Mon", time: "5:00 PM" }, { day: "Wed", time: "5:00 PM" }, { day: "Fri", time: "5:00 PM" }],
    benefits: ["Maximum strength", "Solid lifting technique", "Stronger bones and muscles"],
  },
  {
    id: 7, image: boxing, category: "Combat", title: "Kickboxing", trainer: "Carrie Smith", time: "50 min",
    level: "Intermediate", calories: 600,
    description: "Punches, kicks and knees combined in a fast workout that builds power, speed and stamina.",
    schedule: [{ day: "Tue", time: "7:00 PM" }, { day: "Thu", time: "7:00 PM" }],
    benefits: ["Total-body conditioning", "Better balance", "Releases stress"],
  },
  {
    id: 8, image: cardio, category: "Cardio", title: "HIIT Training", trainer: "Sylvia Holt", time: "35 min",
    level: "Intermediate", calories: 500,
    description: "Short bursts of hard work followed by short rests. A quick, effective workout for busy schedules.",
    schedule: [{ day: "Mon", time: "7:30 AM" }, { day: "Wed", time: "7:30 AM" }, { day: "Sat", time: "9:00 AM" }],
    benefits: ["Time-efficient", "Boosts metabolism", "Improves fitness fast"],
  },
];