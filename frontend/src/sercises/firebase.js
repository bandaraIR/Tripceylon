
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCo7MUo7yR-C1oD8cxEn0FPR9uSgCBYz7c",
  authDomain: "tripceylon-37a09.firebaseapp.com",
  projectId: "tripceylon-37a09",
  storageBucket: "tripceylon-37a09.firebasestorage.app",
  messagingSenderId: "567875826884",
  appId: "1:567875826884:web:b2c2fc549c3e8d303e8591",
  measurementId: "G-JEHXH3JSY7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);        
export const auth = getAuth(app);           
export const storage = getStorage(app);     

export default app;