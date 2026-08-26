// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBQA-6kHb4F20BQmpBWMABq7jVVGtL8ygM",
  authDomain: "chips01-41b3f.firebaseapp.com",
  projectId: "chips01-41b3f",
  storageBucket: "chips01-41b3f.firebasestorage.app",
  messagingSenderId: "491710562288",
  appId: "1:491710562288:web:4416204261aa6cd2662735",
  measurementId: "G-KKXRXWL5CD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics conditionally (only in browser environments where supported)
let analytics = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export { app, analytics };
export default app;
