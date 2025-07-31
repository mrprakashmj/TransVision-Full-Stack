import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "transvision-ij8c0",
  appId: "1:351297333356:web:55ae756773e5038a4b5049",
  storageBucket: "transvision-ij8c0.firebasestorage.app",
  apiKey: "AIzaSyB_IojLCmNXSahD_UmwU3ryj-Swc0to4U8",
  authDomain: "transvision-ij8c0.firebaseapp.com",
  messagingSenderId: "351297333356",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);

export { auth, app };
