import { useEffect, useState } from "react"; // useState = memory, useEffect = run code at the right time
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
  onAuthStateChanged,
} from "firebase/auth"; // ready-made login tools from Firebase
// import { auth } from "../firebase/firebase.config"; // our connection to Firebase
import { AuthContext } from "./AuthContext"; // the notice board from the last step
import { auth } from "../../firebase_temp/firebase.config";
// userservices from the server
import syncUserWithBackend from "../services/userServices.js"
const googleProvider = new GoogleAuthProvider(); // tells Firebase we want Google sign-in

// AuthProvider puts the user and the login functions on the notice board
function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = nobody is logged in
  const [loading, setLoading] = useState(true); // true while Firebase checks "is someone logged in?"
  const [, setTick] = useState(0); // a counter we bump to make the website redraw after a profile update
  // Create a new account with email and password
  const registerUser = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);

  // Log in with email and password
  const loginUser = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  // Log in with a Google popup
  const googleLogin = () => signInWithPopup(auth, googleProvider);

  // Log out
  const logoutUser = () => signOut(auth);

  // Save the user's name and photo on their Firebase account
  // Save the user's name and photo, then redraw so the new name shows everywhere
  const updateUserProfile = async (name, photoURL) => {
  if (!auth.currentUser) {
    throw new Error("No authenticated user found");
  }

  // Update Firebase profile
  await updateProfile(auth.currentUser, {
    displayName: name,
    photoURL,
  });

  // Sync updated profile with MongoDB
  await syncUserWithBackend(auth.currentUser);

  // Refresh website UI
  setTick((t) => t + 1);
};

  // The watchman: Firebase calls this function every time someone logs in or out,
  // and once when the page first loads
  useEffect(() => {
  const unsubscribe = onAuthStateChanged(
    auth,
    async (currentUser) => {
      setUser(currentUser);

      try {
        if (currentUser) {
          await syncUserWithBackend(currentUser);
        }
      } catch (error) {
        console.error(
          "MongoDB user sync failed:",
          error.message
        );
      } finally {
        setLoading(false);
      }
    }
  );

  return () => unsubscribe();
}, []);

  // Everything we put on the notice board
  const authInfo = {
    user,
    loading,
    registerUser,
    loginUser,
    googleLogin,
    logoutUser,
    updateUserProfile,
  };

  // "children" is the rest of our website. Everything inside can read the notice board
  return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
}

export default AuthProvider;