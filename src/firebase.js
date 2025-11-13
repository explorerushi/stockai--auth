// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; // ✅ Import Firebase Auth

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA_DxijgCw12l0t9oRwpCbww0M7wufKL0s",
  authDomain: "stockai-580ed.firebaseapp.com",
  projectId: "stockai-580ed",
  storageBucket: "stockai-580ed.firebasestorage.app",
  messagingSenderId: "755836419040",
  appId: "1:755836419040:web:00bb7e3afd0d89bab38985",
  measurementId: "G-XRRV33MTLR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ Initialize Firebase Authentication and export it
export const auth = getAuth(app);
export { app, analytics }; // optional, if you want to use them elsewhere
