const firebaseConfig = {
  apiKey: "AIzaSyBp16AD3WZ5qvS089M_b6Gs2qKuYPSVfbU",
  authDomain: "merloove.firebaseapp.com",
  databaseURL: "https://merloove-default-rtdb.firebaseio.com",
  projectId: "merloove",
  storageBucket: "merloove.firebasestorage.app",
  messagingSenderId: "832202761689",
  appId: "1:832202761689:web:beb39e5651ce6cc51ca5c8",
  measurementId: "G-20W7G4PYGM"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Contraseña para habilitar controles de Admin en la TV
const ADMIN_PASS = "hoax2026";