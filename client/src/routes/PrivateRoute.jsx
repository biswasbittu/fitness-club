import { Navigate, useLocation } from "react-router";
import useAuth from "../hooks/useAuth"; // our notice board shortcut

// PrivateRoute is a guard. Anything wrapped inside it is only for logged in users.
function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation(); // the page the user is trying to open

  // 1. Firebase is still checking if someone is logged in: show a spinner, do NOT redirect yet
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-brand" />
      </div>
    );
  }

  // 2. Logged in: show the page
  if (user) {
    return children;
  }

  // 3. Not logged in: go to the Login page and remember where the user wanted to go.
  //    The Login page reads this "from" and sends the user back after login.
  return <Navigate to="/login" state={{ from: location }} replace />;
}

export default PrivateRoute;