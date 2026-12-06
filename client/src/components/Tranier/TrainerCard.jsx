import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

// Social icons shown on every card (links are "#" for now)
const socials = [FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn];
const TrainerCard = ({ trainer }) => {
    return (
        // "group" lets the image zoom and the icons appear when the mouse is over the card
    <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10">
      <img
        src={trainer.image}
        alt={trainer.name}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Dark gradient at the bottom so the name is easy to read */}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />

      {/* Name and role at the bottom of the card */}
      <div className="absolute bottom-0 left-0 w-full p-5 text-center sm:p-6">
        <h3 className="font-heading text-2xl font-semibold uppercase">
          {trainer.name}
        </h3>
        <p className="text-sm font-medium text-brand">{trainer.role}</p>

        {/* Social icons: always visible on touch screens, slide up on hover from lg up */}
        <div className="mt-3 flex justify-center gap-3 transition-all duration-300 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          {socials.map((Icon, index) => (
            <a
              key={index}
              href="#"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-sm text-white backdrop-blur-sm transition-colors hover:bg-brand"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </div>
    );
};

export default TrainerCard;