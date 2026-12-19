// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "visionai-2d6ab.firebaseapp.com",
  projectId: "visionai-2d6ab",
  storageBucket: "visionai-2d6ab.firebasestorage.app",
  messagingSenderId: "588805714588",
  appId: "1:588805714588:web:1d5c1c3a22533ac8367359"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth= getAuth(app);
export const googleProvider=new GoogleAuthProvider();