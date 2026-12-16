// Trainer images (change the file name if yours is .png or .webp)
import trainer1 from "../../src/assets/trainer/t1.jpg";
import trainer2 from "../../src/assets/trainer/t2.jpg";
import trainer3 from "../../src/assets/trainer/t3.jpg";
import trainer4 from "../../src/assets/trainer/t4.jpg";
import trainer5 from "../../src/assets/trainer/t5.jpg";
import trainer6 from "../../src/assets/trainer/t6.jpg";
// One list for the whole website. Home slider, Trainers page and details page all use it.
// Names must match the "trainer" names in classesData.js, so classes can be linked to trainers.
// Replace the sample text with your real trainers later.
export const trainers = [
  {
    id: 1,
    image: trainer1,
    name: "Sylvia Holt",
    role: "Gym Trainer",
    experience: 8,
    clients: 250,
    bio: "Sylvia helps beginners and regular members build strength safely. Her plans are simple, practical and focused on long-term habits instead of quick fixes.",
    specialties: ["Strength Training", "Weight Loss", "Mobility"],
  },
  {
    id: 2,
    image: trainer2,
    name: "Carrie Smith",
    role: "Aerobics Instructor",
    experience: 6,
    clients: 180,
    bio: "Carrie brings energy to every session. Her aerobics and combat classes keep the heart rate up while keeping workouts fun for every fitness level.",
    specialties: ["Aerobics", "Boxing", "Cardio"],
  },
  {
    id: 3,
    image: trainer3,
    name: "Ollie Allen",
    role: "Weights Trainer",
    experience: 10,
    clients: 320,
    bio: "Ollie has a decade of experience in weightlifting and powerlifting. He teaches proper form first, then helps you lift heavier with confidence.",
    specialties: ["Powerlifting", "Muscle Building", "CrossFit"],
  },
  {
    id: 4,
    image: trainer4,
    name: "Rafi Ahmed",
    role: "CrossFit Coach",
    experience: 7,
    clients: 200,
    bio: "Rafi designs high-intensity workouts that build endurance, power and mental toughness. Every session is challenging and always scaled to your level.",
    specialties: ["CrossFit", "HIIT", "Endurance"],
  },
  {
    id: 5,
    image: trainer5,
    name: "Maya Das",
    role: "Yoga Instructor",
    experience: 9,
    clients: 210,
    bio: "Maya guides students through yoga and meditation for flexibility, balance and a calm mind. Her classes suit complete beginners and experienced practitioners alike.",
    specialties: ["Power Yoga", "Meditation", "Flexibility"],
  },
  {
    id: 6,
    image: trainer6,
    name: "Arjun Roy",
    role: "Boxing Coach",
    experience: 5,
    clients: 140,
    bio: "A former amateur boxer, Arjun teaches technique, footwork and conditioning. You will learn to move well, punch right and build real confidence.",
    specialties: ["Boxing", "Kickboxing", "Conditioning"],
  },
 
];