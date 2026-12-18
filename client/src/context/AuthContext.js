// The "notice board". Any component can read from it.

import { createContext } from "react";

// null is the starting value, before AuthProvider fills it (we do that in the next step).
export const AuthContext = createContext(null);