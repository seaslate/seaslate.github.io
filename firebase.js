// Loads Firebase and hands the pieces SeaSlate needs to the app (window.FB).
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, onAuthStateChanged, signInAnonymously, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail,
  EmailAuthProvider, linkWithCredential, signOut,
  updateProfile, deleteUser, reauthenticateWithCredential,
  setPersistence, browserLocalPersistence, browserSessionPersistence
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc, collection, query, orderBy, onSnapshot, setDoc, deleteDoc, getDoc, getDocs, writeBatch
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const cfg = window.SEASLATE_FIREBASE || {};
if (!cfg.apiKey || /YOUR-/.test(cfg.apiKey + cfg.projectId)) {
  window.dispatchEvent(new Event("fb-missing"));
} else {
  const app = initializeApp(cfg);
  const auth = getAuth(app);
  let db;
  try {
    // Keeps a copy on the device so SeaSlate opens fast and works offline.
    db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  } catch (e) {
    db = initializeFirestore(app, {});
  }
  window.FB = {
    auth, db,
    onAuthStateChanged, signInAnonymously, createUserWithEmailAndPassword,
    signInWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail,
    EmailAuthProvider, linkWithCredential, signOut,
    updateProfile, deleteUser, reauthenticateWithCredential,
    setPersistence, browserLocalPersistence, browserSessionPersistence,
    doc, collection, query, orderBy, onSnapshot, setDoc, deleteDoc, getDoc, getDocs, writeBatch
  };
  window.dispatchEvent(new Event("fb-ready"));
}
