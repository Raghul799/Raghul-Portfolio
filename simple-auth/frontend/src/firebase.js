// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCfiNNRX_1pVrrPRJPHYdAWxXFNxUWrMCE",
  authDomain: "portfolio-93525.firebaseapp.com",
  projectId: "portfolio-93525",
  storageBucket: "portfolio-93525.appspot.com",
  messagingSenderId: "420651849099",
  appId: "1:420651849099:web:05fdeef4a17c920f1a8b8e",
  measurementId: "G-KNJK16KCGR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db }; 