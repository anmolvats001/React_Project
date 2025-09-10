// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyCNkiicUJhXZwZ-pk4ywrxeOEbM-p5_PCw",
  authDomain: "swiggy-e3e38.firebaseapp.com",
  projectId: "swiggy-e3e38",
  storageBucket: "swiggy-e3e38.firebasestorage.app",
  messagingSenderId: "837297086971",
  appId: "1:837297086971:web:9ac46ab7fde76f527c2b5e",
  measurementId: "G-TRM2SBQ60N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth= getAuth(app);
export const provider=new GoogleAuthProvider();