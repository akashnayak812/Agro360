import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase safely
let app = null;
let auth = null;
let googleProvider = null;
let analytics = null;

if (import.meta.env.VITE_FIREBASE_API_KEY) {
    try {
        app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        googleProvider = new GoogleAuthProvider();
        if (firebaseConfig.measurementId) {
            try {
                analytics = getAnalytics(app);
            } catch (e) {
                console.warn("Analytics initialization failed:", e);
            }
        }
    } catch (e) {
        console.warn("Firebase setup failed:", e);
    }
} else {
    console.warn("⚠️ VITE_FIREBASE_API_KEY is missing. Running in offline/mock auth mode.");
}

export { app, analytics, auth, googleProvider };