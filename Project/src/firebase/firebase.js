// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCCRSrJdkTvzvFlu6D-8otZrQKANNaWlYs",
    authDomain: "echatbot-f9bd5.firebaseapp.com",
    projectId: "echatbot-f9bd5",
    storageBucket: "echatbot-f9bd5.firebasestorage.app",
    messagingSenderId: "890551302182",
    appId: "1:890551302182:web:99bc0444f63f53e002cee7",
    measurementId: "G-0KVM81HD9P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

window.auth = auth;
export { app, analytics, auth };
