import { initializeApp } from 'firebase/app';
import { getFirestore, Firestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCwW16N5Cw0NSKY3_djnft98UvTnaPcBLg",
  authDomain: "fir-demo-39121.firebaseapp.com",
  projectId: "fir-demo-39121",
  storageBucket: "fir-demo-39121.firebasestorage.app",
  messagingSenderId: "961177416055",
  appId: "1:961177416055:web:c2babc94089280a528f172"
};

const MESSAGES: string = 'messages';

const app = initializeApp(firebaseConfig);
const firestore: Firestore = getFirestore(app);

export { 
    firestore, 
    MESSAGES,
    collection,
    addDoc,
    serverTimestamp
};