
import User from "../models/User.js";

// Sync Firebase user with MongoDB
export const syncUser = async (req, res) => {
  try {
    // Verified information from Firebase token
    const { uid, email } = req.user;

    if (!uid || !email) {
      return res.status(401).json({
        success: false,
        message: "Firebase user information is incomplete",
      });
    }

    // Profile information from request body
    const requestedName =
      typeof req.body?.name === "string"
        ? req.body.name.trim()
        : "";

    const requestedPhotoURL =
      typeof req.body?.photoURL === "string"
        ? req.body.photoURL.trim()
        : "";

    // Set a fallback name if needed
    const name =
      requestedName ||
      req.user.name ||
      email.split("@")[0];

    const photoURL =
      requestedPhotoURL ||
      req.user.picture ||
      "";

    // Create or update user in MongoDB
    const user = await User.findOneAndUpdate(
      { firebaseUid: uid },
      {
        $set: {
          name,
          email: email.toLowerCase(),
          photoURL,
        },
        $setOnInsert: {
          role: "user",
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    ).select("-__v");

    return res.status(200).json({
      success: true,
      message: "User synced successfully",
      user,
    });

  } catch (error) {
    console.error("User sync failed:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This email is already associated with another account",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to sync user",
    });
  }
};
