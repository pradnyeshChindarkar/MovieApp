import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDzoNfMnWSchvlCAFJAOeSXgvmYt6xuMIY",
  authDomain: "movie-react-app-6a84d.firebaseapp.com",
  projectId: "movie-react-app-6a84d",
  storageBucket: "movie-react-app-6a84d.firebasestorage.app",
  messagingSenderId: "789961030608",
  appId: "1:789961030608:web:5c2d865cb751725a43d7d5",
  measurementId: "G-WF70L0RWSN",
  databaseURL:"https://movie-react-app-6a84d-default-rtdb.firebaseio.com"
};

export const app = initializeApp(firebaseConfig);