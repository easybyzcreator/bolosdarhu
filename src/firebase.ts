import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCdarLsmXhsx5cBegs_rqRk2RpM9O1rvnk",
  authDomain: "bolos-da-rhu.firebaseapp.com",
  projectId: "bolos-da-rhu",
  storageBucket: "bolos-da-rhu.firebasestorage.app",
  messagingSenderId: "328288148548",
  appId: "1:328288148548:web:64dd5a93719143c7793011",
  measurementId: "G-FTYMHGH62B"
};

const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);
