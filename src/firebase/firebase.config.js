// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBWOeXlyu_EBUqNNw683U-N4harDIfu1o0",
  authDomain: "coffee-store-auth-2025.firebaseapp.com",
  projectId: "coffee-store-auth-2025",
  storageBucket: "coffee-store-auth-2025.firebasestorage.app",
  messagingSenderId: "861496595374",
  appId: "1:861496595374:web:a3368f8a02976d9e9e2e3f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);