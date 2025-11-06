// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAqJI-Vfroi11eKPwLMXLSA_kTcFlRF8Zs",
    authDomain: "fir-auth-8a8bf.firebaseapp.com",
    projectId: "fir-auth-8a8bf",
    storageBucket: "fir-auth-8a8bf.firebasestorage.app",
    messagingSenderId: "996888083281",
    appId: "1:996888083281:web:eef9c6ae1cec891003b170"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

const auth = getAuth(app)
export { db, auth }