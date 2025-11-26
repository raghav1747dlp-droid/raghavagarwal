// Firebase SDKs
const firebaseConfig = {
  apiKey: "AIzaSyBjr--Ubv3jmHNwRaJwcVt5yuEP-dWtOcc",
  authDomain: "mydocs-a7420.firebaseapp.com",
  projectId: "mydocs-a7420",
  storageBucket: "mydocs-a7420.firebasestorage.app",
  messagingSenderId: "31115141242",
  appId: "1:31115141242:web:09d52f24ea722e254e1bc3"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();
