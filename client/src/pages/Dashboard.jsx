import { motion } from "framer-motion";
import useAuth from "../hooks/useAuth"; // our notice board shortcut

// A simple first version of the user dashboard. We will add real features later.
function Dashboard() {
  const { user } = useAuth();

  // Letter shown if the user has no photo
  const letter = (user.displayName || user.email || "U").charAt(0).toUpperCase();

  // "Member since" date, taken from the account creation time
  const joined = new Date(user.metadata.creationTime).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Boxes that will get real content later
  const boxes = [
    { title: "My Bookings", text: "Your booked plans and classes will appear here." },
    { title: "My Reviews", text: "Reviews you write about our gym will appear here." },
  ];

  return (
    // pt-28 leaves space for the fixed Navbar
    <section className="min-h-screen px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          // Column on mobile (photo above text), row from sm up
          className="flex flex-col items-center gap-6 rounded-2xl border border-white/10 bg-surface-2 p-6 text-center sm:flex-row sm:p-8 sm:text-left"
        >
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName || "User"}
              referrerPolicy="no-referrer"
              className="h-24 w-24 rounded-full border-4 border-brand object-cover"
            />
          ) : (
            <span className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-brand bg-brand/20 font-heading text-5xl font-bold text-brand">
              {letter}
            </span>
          )}

          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">
              Dashboard
            </p>
            <h1 className="mt-1 truncate font-heading text-4xl font-bold uppercase sm:text-5xl">
              Welcome, <span className="text-brand">{user.displayName || "Member"}</span>
            </h1>
            <p className="mt-2 truncate text-white/70">{user.email}</p>
            <p className="text-sm text-white/50">Member since {joined}</p>
          </div>
        </motion.div>

        {/* 1 column on mobile, 2 from md (tablet) up */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {boxes.map((box, index) => (
            <motion.div
              key={box.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 * (index + 1) }}
              className="rounded-2xl border border-white/10 bg-surface-2 p-6 sm:p-8"
            >
              <h2 className="font-heading text-2xl font-semibold uppercase">{box.title}</h2>
              <p className="mt-3 text-white/60">{box.text}</p>
              <span className="mt-4 inline-block rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">
                Coming Soon
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;