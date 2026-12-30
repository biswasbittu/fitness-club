
// Backend API URL
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

// Sync Firebase user with MongoDB
const syncUserWithBackend = async (firebaseUser) => {
  try {
    if (!firebaseUser) {
      throw new Error("Firebase user is not available");
    }

    // Get Firebase ID Token
    const idToken = await firebaseUser.getIdToken();

    // Send user information to Backend
    const response = await fetch(
      `${API_BASE_URL}/api/users/sync`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },

        body: JSON.stringify({
          name: firebaseUser.displayName || "",
          photoURL: firebaseUser.photoURL || "",
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "User synchronization failed"
      );
    }

    return result.user;

  } catch (error) {
    console.error("User sync error:", error.message);
    throw error;
  }
};

export default syncUserWithBackend;
