// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJYm9lnHWyAHyZggCQTysEAta63SfIduc",
  authDomain: "mis-xv-rina.firebaseapp.com",
  projectId: "mis-xv-rina",
  storageBucket: "mis-xv-rina.firebasestorage.app",
  messagingSenderId: "801815163719",
  appId: "1:801815163719:web:bb5478cd6e16dcb05ed262"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);