// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDfuChGw4kVESCeQtNtXMzQ3CS4aFVsABs",
  authDomain: "al-mukhtar-a6d8f.firebaseapp.com",
  projectId: "al-mukhtar-a6d8f",
  storageBucket: "al-mukhtar-a6d8f.firebasestorage.app",
  messagingSenderId: "1000510182194",
  appId: "1:1000510182194:web:f2bc1b23a1e9611ed63d2b",
  measurementId: "G-6VJYSTHRTT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
