import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDYPQdPV0BD3c5C1MwJTDhlGKzKL5hYePg",
  authDomain: "authenticating-c76ff.firebaseapp.com",
  projectId: "authenticating-c76ff",
  storageBucket: "authenticating-c76ff.firebasestorage.app",
  messagingSenderId: "966955661775",
  appId: "1:966955661775:web:97b38da7b76f58b0ce3aba",
  measurementId: "G-5HG64TPWKX"
};


const app = initializeApp(firebaseConfig); 
export const auth = getAuth(app);
