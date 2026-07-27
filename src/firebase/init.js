import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyCRJBAmZFSNdY75m6wZurDYuNdpJe8HQ94',
  authDomain: 'zzha-902bd.firebaseapp.com',
  projectId: 'zzha-902bd',
  storageBucket: 'zzha-902bd.firebasestorage.app',
  messagingSenderId: '33280294562',
  appId: '1:33280294562:web:979a3ef925de460a49e1fb'
}

const firebaseApp = initializeApp(firebaseConfig)
const db = getFirestore(firebaseApp)

export default db
