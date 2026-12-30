
import {
  initializeApp,
  cert,
  getApps,
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";

import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Current file location
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Service Account JSON file location
const serviceAccountPath = path.join(
  __dirname,
  "firebase-service-account.json"
);

// Check whether service account file exists
if (!existsSync(serviceAccountPath)) {
  throw new Error(
    "Firebase service account JSON file not found in server/config"
  );
}

// Read Firebase credentials
const serviceAccount = JSON.parse(
  readFileSync(serviceAccountPath, "utf8")
);

// Initialize Firebase Admin
const firebaseAdminApp =
  getApps().length > 0
    ? getApps()[0]
    : initializeApp({
        credential: cert(serviceAccount),
      });

// Get Firebase Authentication service
const adminAuth = getAuth(firebaseAdminApp);

export { adminAuth };
