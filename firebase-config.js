// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBxt37nYJoo7mQGhBIE8Tu7ICspA4QySPk",
  authDomain: "gestion-loyers-v3.firebaseapp.com",
  projectId: "gestion-loyers-v3",
  storageBucket: "gestion-loyers-v3.firebasestorage.app",
  messagingSenderId: "203805945425",
  appId: "1:203805945425:web:6509afe3d356bfc6cc5270",
  measurementId: "G-YTHW7TYT3N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
