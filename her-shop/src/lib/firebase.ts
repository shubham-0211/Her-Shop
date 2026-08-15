import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyA1j4tNI2U95HEIBayVvHcHMXKvTZAVUKw',
  authDomain: 'hershop-51033.firebaseapp.com',
  projectId: 'hershop-51033',
  storageBucket: 'hershop-51033.firebasestorage.app',
  messagingSenderId: '803253814670',
  appId: '1:803253814670:web:fecf0c2f6a683c3a1110df',
  measurementId: 'G-KYZQC7B2Z3',
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);

