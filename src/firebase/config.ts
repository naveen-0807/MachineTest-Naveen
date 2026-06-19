import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore, enableNetwork } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize app
const app = initializeApp(firebaseConfig);

// ✅ SINGLE AUTH INSTANCE (IMPORTANT)
export const auth = getAuth(app);

// Firestore
export const db = getFirestore(app);

// Enable network
enableNetwork(db)
  .then(() => console.log("Firestore online"))
  .catch(console.error);

// ✅ FIX: persistence must use SAME auth instance
setPersistence(auth, browserLocalPersistence)
  .catch(console.error);