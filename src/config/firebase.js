// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB4sawmGNdEtrLv5rredBdQxyfDm40SjCU",
  authDomain: "vite-contact-8a378.firebaseapp.com",
  projectId: "vite-contact-8a378",
  storageBucket: "vite-contact-8a378.firebasestorage.app",
  messagingSenderId: "265533389358",
  appId: "1:265533389358:web:0adf9f9a2b7be8b900bdbf"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db= getFirestore(app)