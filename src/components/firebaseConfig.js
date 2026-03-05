import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from
"firebase/firestore";
const firebaseConfig = {
apiKey: "AIzaSyBjSh686L88phTx0g46C5mE_4n6zue_6j8",
authDomain: "reactwebapp-488f8.firebaseapp.com",
projectId: "reactwebapp-488f8",
storageBucket: "reactwebapp-488f8.firebasestorage.app",
messagingSenderId: "598096865101",
appId: "1:598096865101:web:607550b17dd839e6adf904"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db, collection, getDocs, addDoc, updateDoc, deleteDoc, doc };