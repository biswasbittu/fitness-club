import { useState } from "react"; // to remember the form values, errors and loading state
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import useAuth from "../hooks/useAuth"; // our notice board shortcut

// Turn Firebase's error code into a friendly sentence
const getErrorMessage = (code) => {
  switch (code) {
    case "auth/invalid-credential": // newer Firebase uses this for a wrong email OR wrong password
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Email or password is incorrect.";
    case "auth/invalid-email":
      return "This email address is not valid.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a little and try again.";
    case "auth/network-request-failed":
      return "Network problem. Please check your internet and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
};

function Login() {
  const { user, loginUser, googleLogin } = useAuth(); // from the notice board
  const navigate = useNavigate();
  const location = useLocation();

  // If a private page sent the user here, it saved the page in location.state.from.
  // After login we send the user back there. If nothing is saved, we go to Home ("/").
  const from = location.state?.from?.pathname || "/";

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Already logged in? No need to see the login page, go back where we were going
  if (user) {
    return <Navigate to={from} replace />;
  }

  // Runs on every keystroke: updates only the field that changed
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Please enter a valid email.";
    if (formData.password.length === 0) newErrors.password = "Please enter your password.";
    return newErrors;
  };

  // Log in with email and password
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setSubmitting(true);
    try {
      await loginUser(formData.email, formData.password);
      toast.success("Welcome back!");
      navigate(from, { replace: true }); // replace: the Back button will not return to the login page
    } catch (error) {
      toast.error(getErrorMessage(error.code));
    } finally {
      setSubmitting(false);
    }
  };

  // Log in with Google
  const handleGoogle = async () => {
    try {
      await googleLogin();
      toast.success("Signed in with Google!");
      navigate(from, { replace: true });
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
          Welcome <span className="text-brand">Back</span>
        </h1>
        <p className="mt-2 text-center text-white/60">Log in to continue your fitness journey.</p>

        {/* noValidate = we do our own checking instead of the browser's pop-ups */}
        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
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
                placeholder="Your password"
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

          {/* disabled while submitting, so the user cannot press it twice */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Logging in..." : "Log In"}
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
          New here?{" "}
          <Link to="/register" className="font-semibold text-brand hover:underline">
            Create an account
          </Link>
        </p>
      </motion.div>
    </section>
  );
}

export default Login;