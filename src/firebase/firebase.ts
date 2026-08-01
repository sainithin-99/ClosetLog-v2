import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBLGKI2sz3JG3GkL0JhpjvqVQh27cqrqIQ",
  authDomain: "closetlog-b8a41.firebaseapp.com",
  projectId: "closetlog-b8a41",
  storageBucket: "closetlog-b8a41.firebasestorage.app",
  messagingSenderId: "397511587120",
  appId: "1:397511587120:web:311795d4bf9098cb5504f5",
};

export const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export const storage = getStorage(app);