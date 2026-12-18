import { Outlet, ScrollRestoration } from "react-router";
import { Toaster } from "react-hot-toast";
// IMPORTANT: copy this exact Navbar import line from your Mainlayouts.jsx file,
// because your Navbar may be in a different folder than the path written here.
import Navbar from "../components/Navbar/Navbar";

// Layout for Login and Register pages: Navbar on top, no Footer (a simple, focused page)
const AuthLayout = () => {
  return (
    <div>
      <Navbar />
      <Outlet />

      {/* Scrolls to the top when we open a new page */}
      <ScrollRestoration />

      {/* Notifications. Only one layout is shown at a time, so there are no double messages */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#15151b",
            color: "#ffffff",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        }}
      />
    </div>
  );
};

export default AuthLayout;