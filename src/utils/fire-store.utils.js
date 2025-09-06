// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyB8sECkDRK05Gc7L2EsogkStwaOvzlE5nE',
  authDomain: 'wingmam-ef780.firebaseapp.com',
  projectId: 'wingmam-ef780',
  storageBucket: 'wingmam-ef780.firebasestorage.app',
  messagingSenderId: '1080610302622',
  appId: '1:1080610302622:web:bde31463f6040fba56698f',
  measurementId: 'G-64TC00TC6D',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

import {
  getAuth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
const auth = getAuth(app)
const googleProvider = new GoogleAuthProvider()

// Email/Password sign up
export const signUpWithEmail = async (email, password) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  )
  return userCredential.user
}

// Email/Password sign in
export const signInWithEmail = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password)
  return userCredential.user
}

// Google sign in
export const signInWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider)
  return result.user
}

// Sign out
export const logout = async () => {
  await signOut(auth)
}
