
import express from "express";

import verifyFirebaseToken from "../middleware/verifyFirebaseToken.js";
import { syncUser } from "../controllers/userController.js";

const router = express.Router();

// Protected route: Sync Firebase user with MongoDB
router.post("/sync", verifyFirebaseToken, syncUser);

export default router;
