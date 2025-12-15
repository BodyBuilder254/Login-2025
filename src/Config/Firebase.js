
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider} from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDsR1SkJLQXlgWacSO8b7j5EcWFxXzlVSQ",
  authDomain: "login-2025-e625c.firebaseapp.com",
  projectId: "login-2025-e625c",
  storageBucket: "login-2025-e625c.firebasestorage.app",
  messagingSenderId: "1023981504004",
  appId: "1:1023981504004:web:a853c8770f1d5b1bb3d751",
  measurementId: "G-NQZ991C87S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
