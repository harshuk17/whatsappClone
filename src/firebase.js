// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBxlDioA64fJ-h5QoBkgh2q8suIOhbdarE",
  authDomain: "waclone-43639.firebaseapp.com",
  projectId: "waclone-43639",
  storageBucket: "waclone-43639.firebasestorage.app",
  messagingSenderId: "11847653043",
  appId: "1:11847653043:web:c95b400d49a0f942c0c2c6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const provider= new GoogleAuthProvider();
const db = getFirestore(app);
const storage = getStorage(app);

export {auth,provider,db,storage};