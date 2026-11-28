import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB1TuNKGvVP_X3mVDMx-xAMX2YZqbzqahQ",
  authDomain: "blog-dashboard-afb03.firebaseapp.com",
  projectId: "blog-dashboard-afb03",
  storageBucket: "blog-dashboard-afb03.firebasestorage.app",
  messagingSenderId: "658077001598",
  appId: "1:658077001598:web:20cd82d0e6483582b8b52f",
  measurementId: "G-Z2K81V81DG"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
