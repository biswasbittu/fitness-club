
import { adminAuth } from "../config/firebaseAdmin.js";

// Verify Firebase ID Token
const verifyFirebaseToken = async (req, res, next) => {
  try {
    // Get Authorization header
    const authHeader = req.headers.authorization;

    // Extract Bearer token
    const tokenMatch = authHeader?.match(/^Bearer\s+(.+)$/i);

    if (!tokenMatch) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Access token is missing",
      });
    }

    const idToken = tokenMatch[1];

    // Verify token with Firebase Admin
    const decodedToken = await adminAuth.verifyIdToken(idToken);

    // Attach verified user information to request
    req.user = decodedToken;

    // Continue to next middleware or route
    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid or expired token",
    });
  }
};

export default verifyFirebaseToken;
