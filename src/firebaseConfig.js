// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAb9beBPStbqcEs8-cE2J82wh1B8tnBnfE",
  authDomain: "auth-cit2026.firebaseapp.com",
  projectId: "auth-cit2026",
  storageBucket: "auth-cit2026.firebasestorage.app",
  messagingSenderId: "931822326824",
  appId: "1:931822326824:web:4f7c6a60d46f9f99c2511d",
  measurementId: "G-BL0SW9N9WW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default firebaseConfig;