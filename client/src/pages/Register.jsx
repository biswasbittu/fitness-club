import { useState } from "react"; // to remember the form values, errors and loading state
import { Link, Navigate, useNavigate } from "react-router"; // Navigate = redirect, useNavigate = redirect by code
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import useAuth from "../hooks/useAuth"; // our notice board shortcut

// Starting (empty) values of the form
const emptyForm = { name: "", photo: "", email: "", password: "", confirm: "" };

// Turn Firebase's error code into a friendly sentence
const getErrorMessage = (code) => {
  switch (code) {
    case "auth/email-already-in-use":
      return "This email is already registered. Please log in instead.";
    case "auth/invalid-email":
      return "This email address is not valid.";
    case "auth/weak-password":
      return "Password is too weak. Use at least 6 characters.";
    case "auth/network-request-failed":
      return "Network problem. Please check your internet and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
};

function Register() {
  const { user, registerUser, updateUserProfile, googleLogin } = useAuth(); // from the notice board
  const navigate = useNavigate();

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({}); // example: { email: "Enter a valid email" }
  const [showPassword, setShowPassword] = useState(false); // eye button: show or hide password
  const [submitting, setSubmitting] = useState(false); // true while waiting for Firebase

  // Already logged in? No need to register again, go to Home.
  // (This must stay AFTER all the useState lines above.)
  if (user) {
    return <Navigate to="/" replace />;
  }

  // Runs on every keystroke: updates only the field that changed
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" }); // clear this field's error while typing
  };

  // Check every field and collect the problems
  const validate = () => {
    const newErrors = {};
    if (formData.name.trim().length < 2) newErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Please enter a valid email.";

    // Password rules: at least 6 characters, one capital letter, one small letter
    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    } else if (!/[A-Z]/.test(formData.password) || !/[a-z]/.test(formData.password)) {
      newErrors.password = "Use at least one capital and one small letter.";
    }

    if (formData.confirm !== formData.password) newErrors.confirm = "Passwords do not match.";
    return newErrors;
  };

  // Register with email and password
  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the page from reloading

    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setSubmitting(true);
    try {
      await registerUser(formData.email, formData.password); // 1. create the account
      await updateUserProfile(formData.name.trim(), formData.photo.trim() || null); // 2. save name and photo
      toast.success("Account created! Welcome to Fitness Club.");
      navigate("/"); // go to the Home page
    } catch (error) {
      toast.error(getErrorMessage(error.code)); // show a friendly message
    } finally {
      setSubmitting(false); // always stop the loading state, success or failure
    }
  };

  // Register (or log in) with Google
  const handleGoogle = async () => {
    try {
      await googleLogin();
      toast.success("Signed in with Google!");
      navigate("/");
    } catch (error) {
      // If the user simply closed the popup, stay quiet
      if (error.code !== "auth/popup-closed-by-user") {
        toast.error(getErrorMessage(error.code));
      }
    }
  };

  // Input style: red border if this field has an error, normal otherwise
  const fieldClass = (name) =>
    `w-full rounded-xl border bg-surface px-4 py-3 text-white placeholder-white/40 outline-none transition-colors focus:border-brand ${
      errors[name] ? "border-red-500" : "border-white/15"
    }`;

  return (
    // pt-28 leaves space for the fixed Navbar
    <section className="flex min-h-screen items-center justify-center px-4 pb-16 pt-28 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md rounded-2xl border border-white/10 bg-surface-2 p-6 sm:p-8"
      >
        <h1 className="text-center font-heading text-4xl font-bold uppercase sm:text-5xl">
          Create <span className="text-brand">Account</span>
        </h1>
        <p className="mt-2 text-center text-white/60">Join Fitness Club in less than a minute.</p>

        {/* noValidate = we do our own checking instead of the browser's pop-ups */}
        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-white/80">Full Name</label>
            <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Your name" className={fieldClass("name")} />
            {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="photo" className="mb-2 block text-sm font-medium text-white/80">Photo URL (optional)</label>
            <input id="photo" name="photo" type="url" value={formData.photo} onChange={handleChange} placeholder="https://..." className={fieldClass("photo")} />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/80">Email</label>
            <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className={fieldClass("email")} />
            {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-white/80">Password</label>
            {/* relative box so the eye button can sit inside the input on the right */}
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
                className={`${fieldClass("password")} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 transition-colors hover:text-brand"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password}</p>}
          </div>

          <div>
            <label htmlFor="confirm" className="mb-2 block text-sm font-medium text-white/80">Confirm Password</label>
            <input
              id="confirm"
              name="confirm"
              type={showPassword ? "text" : "password"}
              value={formData.confirm}
              onChange={handleChange}
              placeholder="Type the password again"
              className={fieldClass("confirm")}
            />
            {errors.confirm && <p className="mt-1 text-sm text-red-400">{errors.confirm}</p>}
          </div>

          {/* disabled while submitting, so the user cannot press it twice */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-4 text-sm text-white/40">
          <span className="h-px flex-1 bg-white/10" />
          OR
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          className="flex w-full items-center justify-center gap-3 rounded-full border border-white/20 px-8 py-3 font-semibold text-white transition-colors hover:border-brand hover:text-brand"
        >
          <FaGoogle /> Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-white/60">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand hover:underline">
            Log in
          </Link>
        </p>
      </motion.div>
    </section>
  );
}

export default Register;