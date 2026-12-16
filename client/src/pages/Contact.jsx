import { useState } from "react"; // to remember what the user types
import { motion } from "framer-motion";
import toast from "react-hot-toast"; // pop-up notifications
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import PageHeader from "../components/PageHeader/PageHeader";
import Container from "../components/Container/Container";

// Change these details to your own
const contactInfo = [
  { icon: FaMapMarkerAlt, title: "Address", lines: ["Behind Bogula Sri Krishna College", "Bogula, Hanskhali, Nadia - 741501"] },
  { icon: FaPhoneAlt, title: "Phone", lines: ["+91 98765 43210"] },
  { icon: FaEnvelope, title: "Email", lines: ["hello@fitnessclub.com"] },
  { icon: FaClock, title: "Opening Hours", lines: ["Mon - Fri: 5 AM - 10 PM", "Sat - Sun: 6 AM - 9 PM"] },
];

// The options of the dropdown
const interests = ["General Inquiry", "Free Trial", "Membership", "Personal Training"];

// Empty form: used at the start and after a successful submit
const emptyForm = { name: "", email: "", phone: "", interest: "Free Trial", message: "" };

function Contact() {
  const [formData, setFormData] = useState(emptyForm);

  // One function for all inputs: the "name" attribute tells us which field changed
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value }); // copy old data, change only this field
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading

    // Simple checks. toast.error shows a red pop-up and "return" stops the function
    if (formData.name.trim().length < 2) {
      return toast.error("Please enter your name.");
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      return toast.error("Please enter a valid email address.");
    }
    if (formData.message.trim().length < 10) {
      return toast.error("Please write a message of at least 10 characters.");
    }

    // For now we only show a success message. Later we will send this data to our backend.
    console.log("Form data:", formData);
    toast.success("Thank you! We will contact you soon.");
    setFormData(emptyForm); // clear the form
  };

  // Shared style for all inputs
  const inputClass =
    "w-full rounded-xl border border-white/15 bg-surface px-4 py-3 text-white placeholder-white/40 outline-none transition-colors focus:border-brand";
  const labelClass = "mb-2 block text-sm font-medium text-white/80";

  return (
    <div>
      <PageHeader
        title="Contact"
        highlight="Us"
        text="Have a question or want to try us for free? Send us a message."
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          {/* 1 column on mobile and tablet, from lg: info (2 parts) + form (3 parts) */}
          <div className="grid gap-8 lg:grid-cols-5">
            {/* LEFT: contact info cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-surface-2 p-5 sm:p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/15 text-lg text-brand">
                      <Icon />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-semibold uppercase">
                        {item.title}
                      </h3>
                      {item.lines.map((line) => (
                        <p key={line} className="text-white/70">
                          {line}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* RIGHT: the form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-white/10 bg-surface-2 p-6 sm:p-8 lg:col-span-3"
            >
              <h2 className="font-heading text-3xl font-bold uppercase">
                Send Us a <span className="text-brand">Message</span>
              </h2>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>Full Name</label>
                  <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>Email</label>
                  <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>Phone (optional)</label>
                  <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" className={inputClass} />
                </div>

                <div>
                  <label htmlFor="interest" className={labelClass}>I am interested in</label>
                  <select id="interest" name="interest" value={formData.interest} onChange={handleChange} className={inputClass}>
                    {interests.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {/* sm:col-span-2 makes the message box as wide as both columns */}
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelClass}>Message</label>
                  <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} placeholder="How can we help you?" className={inputClass} />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-dark sm:w-auto"
              >
                Send Message
              </button>
            </motion.form>
          </div>

          {/* Map: change "Kolkata" in the link to your real address later */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Fitness Club location"
              src="https://www.google.com/maps?q=Bogula+Sri+Krishna+College,+Hanskhali,+Nadia,+West+Bengal+741502&output=embed"
              className="h-72 w-full sm:h-96"
              loading="lazy"
            />
          </div>
        </Container>
      </section>
    </div>
  );
}

export default Contact;