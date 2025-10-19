// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB0ZGVxH1aC3Ho6G0HUVWthBgV9zVE8O9Q",
  authDomain: "aroy-online-poker-game.firebaseapp.com",
  projectId: "aroy-online-poker-game",
  storageBucket: "aroy-online-poker-game.firebasestorage.app",
  messagingSenderId: "84205686847",
  appId: "1:84205686847:web:cd8ee55755c8abd37a688a",
  measurementId: "G-XXZG2D2S0X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get a reference to the auth service and the database
export const auth = getAuth(app);
export const database = getDatabase(app);
export const analytics = getAnalytics(app);