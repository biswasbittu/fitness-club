import { initializeApp } from "firebase/app"; // starts the connection to Firebase
import { getAuth } from "firebase/auth"; // the login (authentication) tool

// Read each value from the .env file instead of writing it here.
// import.meta.env is how Vite gives us the values that start with VITE_
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Connect our website to our Firebase project
const app = initializeApp(firebaseConfig);

// "auth" is the login tool. Other files will import it to register, log in and log out users
export const auth = getAuth(app);

// TEMPORARY test line: prints our project name in the browser console. We will delete it later.
console.log("Firebase connected to project:", app.options.projectId);

export default app;