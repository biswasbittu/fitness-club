import { useState } from "react"; // useState lets a component remember something (menu open or closed)
import { Link, NavLink } from "react-router";
import { FaBars, FaTimes } from "react-icons/fa"; // hamburger icon and close (X) icon

// Menu items: name shown on screen + the URL it opens
const navLinks = [
  { name: "Home", path: "/" },
  { name: "Classes", path: "/classes" },
  { name: "Trainers", path: "/trainers" },
  { name: "BMI", path: "/bmi" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  // isOpen = is the mobile menu open? false at start. setIsOpen changes it.
  const [isOpen, setIsOpen] = useState(false);

  // Shared style for links: orange when active, soft white otherwise
  const linkClass = ({ isActive }) =>
    `font-medium transition-colors hover:text-brand ${
      isActive ? "text-brand" : "text-white/80"
    }`;

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-white/5 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 xl:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="font-heading text-2xl font-bold uppercase tracking-wide sm:text-3xl"
        >
          Fitness <span className="text-brand">Club</span>
        </Link>

        {/* Desktop menu: hidden below lg (1024px), shown on laptop and bigger */}
        <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} end={link.path === "/"} className={linkClass}>
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Join Us button */}
        <Link
          to="/login"
          className="hidden rounded-full bg-brand px-6 py-2 font-semibold text-white transition-colors hover:bg-brand-dark lg:inline-block"
        >
          Join Us
        </Link>

        {/* Hamburger button: visible on mobile and tablet, hidden from lg up */}
        <button
          onClick={() => setIsOpen(!isOpen)} // flip open/closed on every click
          className="text-2xl text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile menu: only drawn when isOpen is true, and hidden from lg up */}
      {isOpen && (
        <div className="border-t border-white/10 bg-surface/95 px-4 pb-6 pt-4 sm:px-6 lg:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setIsOpen(false)} // close the menu after choosing a page
                  className={({ isActive }) =>
                    `block py-1 text-lg ${linkClass({ isActive })}`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link
            to="/login"
            onClick={() => setIsOpen(false)}
            className="mt-6 block rounded-full bg-brand px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Join Us
          </Link>
        </div>
      )}
    </header>
  );
}

export default Navbar;