import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBLX5yia5WAresRof8GDyaduy-up_ue-Go",
  authDomain: "sadbhav-4c7a2.firebaseapp.com",
  databaseURL: "https://sadbhav-4c7a2-default-rtdb.firebaseio.com",
  projectId: "sadbhav-4c7a2",
  storageBucket: "sadbhav-4c7a2.firebasestorage.app",
  messagingSenderId: "746214701030",
  appId: "1:746214701030:web:a0860fe94a368a3909c827",
  measurementId: "G-PPGGYMP2PB",
};

const firebaseApp = initializeApp(firebaseConfig);
getAnalytics(firebaseApp);

export { firebaseApp };
