import { useContext } from "react"; // lets a component read from a notice board

import { AuthContext } from "../context/AuthContext"; // our notice board

// A shortcut. In any page we can now write:
//   const { user, loginUser } = useAuth();
// and get the logged-in user and the login functions.
const useAuth = () => useContext(AuthContext);

export default useAuth;