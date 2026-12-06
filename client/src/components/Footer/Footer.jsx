import { Link } from "react-router";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import Container from "../Container/Container";

// Change these links, contact details and social links to your own
const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Classes", path: "/classes" },
  { name: "Trainers", path: "/trainers" },
  { name: "BMI Calculator", path: "/bmi" },
  { name: "Contact", path: "/contact" },
];

const socials = [
  { icon: FaFacebookF, label: "Facebook", href: "#" },
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaTwitter, label: "Twitter", href: "#" },
  { icon: FaYoutube, label: "YouTube", href: "#" },
];

const timings = [
  { day: "Mon - Fri", time: "5:00 AM - 10:00 PM" },
  { day: "Saturday", time: "6:00 AM - 9:00 PM" },
  { day: "Sunday", time: "7:00 AM - 1:00 PM" },
];

const Footer = () => {
    return (
 <footer className="border-t border-white/10 bg-surface-2">
      <Container className="py-12 sm:py-16">
        {/* 1 column on mobile, 2 on tablet (sm), 4 on laptop (lg) */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: logo, short text and social icons */}
          <div>
            <Link
              to="/"
              className="font-heading text-3xl font-bold uppercase tracking-wide"
            >
              Fitness <span className="text-brand">Club</span>
            </Link>
            <p className="mt-4 text-white/70">
              Your place to get stronger, healthier and more confident. Train
              with us and feel the difference.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm transition-colors hover:bg-brand"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: quick links */}
          <div>
            <h3 className="font-heading text-xl font-semibold uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/70 transition-colors hover:text-brand"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: opening hours */}
          <div>
            <h3 className="font-heading text-xl font-semibold uppercase">
              Opening Hours
            </h3>
            <ul className="mt-4 space-y-3">
              {timings.map((item) => (
                <li key={item.day} className="text-white/70">
                  <span className="block font-medium text-white">{item.day}</span>
                  {item.time}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: contact details */}
          <div>
            <h3 className="font-heading text-xl font-semibold uppercase">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-4 text-white/70">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-brand" />
                Bagula Collegepara ,Bagula, Hanskhali,Nadia,wb, India, 741502
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="shrink-0 text-brand" />
                +91 0000000000
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="shrink-0 text-brand" />
                hello@fitnessclub.com
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom bar with copyright. getFullYear() always shows the current year */}
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/50">
        © {new Date().getFullYear()} Fitness Club. All rights reserved.
      </div>
    </footer>
    );
};

export default Footer;