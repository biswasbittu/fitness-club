import { useEffect, useRef, useState } from "react"; // useRef = points to an element, useEffect = runs code at the right time
import { Link, NavLink, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { FaBars, FaTimes, FaSignOutAlt } from "react-icons/fa";
import useAuth from "../../hooks/useAuth"; // "../../" = go up two folders (Navbar, then components) to reach src

// Menu items: name shown on screen + the URL it opens
const navLinks = [
  { name: "Home", path: "/" },
  { name: "Classes", path: "/classes" },
  { name: "Trainers", path: "/trainers" },
  { name: "BMI", path: "/bmi" },
  { name: "Contact", path: "/contact" },
];

// Round avatar: shows the user's photo if there is one, otherwise the first letter of the name
function UserAvatar({ user, size = "h-10 w-10" }) {
  const [imgError, setImgError] = useState(false); // true if the photo link is broken
  const letter = (user.displayName || user.email || "U").charAt(0).toUpperCase();

  if (user.photoURL && !imgError) {
    return (
      <img
        src={user.photoURL}
        alt={user.displayName || "User"}
        referrerPolicy="no-referrer" // helps Google profile photos load
        onError={() => setImgError(true)} // if the photo fails, switch to the letter
        className={`${size} rounded-full border-2 border-brand object-cover`}
      />
    );
  }

  return (
    <span
      className={`${size} flex items-center justify-center rounded-full border-2 border-brand bg-brand/20 font-semibold text-brand`}
    >
      {letter}
    </span>
  );
}

function Navbar() {
  const { user, loading, logoutUser } = useAuth(); // user = null when nobody is logged in
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false); // mobile menu open or closed
  const [dropdownOpen, setDropdownOpen] = useState(false); // profile dropdown open or closed
  const dropdownRef = useRef(null); // points to the profile box, to detect clicks outside it

  // Close the dropdown when the user clicks anywhere outside of it
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside); // cleanup
  }, []);

  // Log out, show a message and go to the Home page
  const handleLogout = async () => {
    try {
      await logoutUser();
      setDropdownOpen(false);
      setIsOpen(false);
      toast.success("Logged out successfully.");
      navigate("/");
    } catch {
      toast.error("Could not log out. Please try again.");
    }
  };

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

        {/* Desktop menu: hidden below xl (1280px), shown on large screens */}
        <ul className="hidden items-center gap-8 xl:flex xl:gap-10">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} end={link.path === "/"} className={linkClass}>
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop right side: depends on the login state */}
        <div className="hidden items-center gap-4 xl:flex">
          {loading ? (
            // Firebase is still checking: show a grey pulsing box
            <div className="h-10 w-28 animate-pulse rounded-full bg-white/10" />
          ) : user ? (
            // Logged in: avatar + name, click to open the dropdown (Log Out is inside it)
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-4 transition-colors hover:border-brand"
              >
                <UserAvatar user={user} />
                <span className="max-w-[8rem] truncate text-sm font-medium">
                  {user.displayName || "My Account"}
                </span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-64 rounded-xl border border-white/10 bg-surface-2 p-4 shadow-xl">
                  <p className="truncate font-semibold">{user.displayName || "Member"}</p>
                  <p className="truncate text-sm text-white/60">{user.email}</p>
                  <button
                    onClick={handleLogout}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand px-4 py-2 font-semibold text-white transition-colors hover:bg-brand-dark"
                  >
                    <FaSignOutAlt /> Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            // Not logged in: one Join Us button. The Register page has a "Log in" link for existing members
            <Link
              to="/register"
              className="rounded-full bg-brand px-6 py-2 font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Join Us
            </Link>
          )}
        </div>

        {/* Mobile and tablet: small avatar (if logged in) + hamburger button. Hidden from xl up */}
        <div className="flex items-center gap-3 xl:hidden">
          {!loading && user && (
            <button onClick={() => setIsOpen(!isOpen)} aria-label="Open account menu">
              <UserAvatar user={user} size="h-9 w-9" />
            </button>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)} // flip open/closed on every click
            className="text-2xl text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile menu: only drawn when isOpen is true, and hidden from xl up */}
      {isOpen && (
        <div className="border-t border-white/10 bg-surface/95 px-4 pb-6 pt-4 sm:px-6 xl:hidden">
          {/* User card at the top, only when logged in */}
          {user && (
            <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <UserAvatar user={user} size="h-12 w-12" />
              <div className="min-w-0">
                <p className="truncate font-semibold">{user.displayName || "Member"}</p>
                <p className="truncate text-sm text-white/60">{user.email}</p>
              </div>
            </div>
          )}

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

          {/* Bottom of the mobile menu: Log Out when logged in, one Join Us button when not */}
          {!loading &&
            (user ? (
              <button
                onClick={handleLogout}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                <FaSignOutAlt /> Log Out
              </button>
            ) : (
              <Link
                to="/register"
                onClick={() => setIsOpen(false)} // close the menu after choosing
                className="mt-6 block w-full rounded-full bg-brand px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Join Us
              </Link>
            ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;