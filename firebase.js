// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCslexY_IfMIhxyTeLf7NPKcmE6Yn3APW4",
  authDomain: "the-blog-3f39d.firebaseapp.com",
  projectId: "the-blog-3f39d",
  storageBucket: "the-blog-3f39d.appspot.com",
  messagingSenderId: "16563402355",
  appId: "1:16563402355:web:424cbd25aecbf15c23dc06",
  measurementId: "G-7356FPRCXB"
};

// Initialize
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

