import { GoogleAuthProvider, getAuth, onAuthStateChanged, signInWithPopup, updateProfile } from "firebase/auth";
import { initializeApp } from 'firebase/app';
import { createUser, ExistUserInDataBase, getUserByEmail, renameUserInAccounts, updateUserByEmail } from "./database";
import { getCachedProfilePhoto, setProfilePhoto } from "../utils/profilePhoto.js";

const provider = new GoogleAuthProvider();
const firebaseConfig = {
    apiKey: import.meta.env.VITE_API_KEY,
    authDomain: import.meta.env.VITE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_STORAGE_BUCKET, // <--- Pasar a Enviroments
    messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_APP_ID,
    measurementId: import.meta.env.VITE_MEASUREMENT_ID,
}
const app = initializeApp(firebaseConfig);

export function LoginGoogle(){

   //Function for add user, for create user
   const addUserInDataBase = (user) => {
      
      const newUser = {}
      newUser.uid = user.uid
      newUser.email = user.email
      newUser.name = user.displayName
      newUser.photoURL = user.photoURL
      newUser.dateCreation = new Date().toLocaleDateString()
      newUser.accounts = []

      createUser(newUser);
   }


 const auth = getAuth()

 signInWithPopup(auth, provider)
 .then(async(result) => {
    const exists = await ExistUserInDataBase(result.user.email);
    if(exists){
      console.log("Ya existe este usuario");
    } else {
      addUserInDataBase(result.user);
    }
   })
   .catch((error) => {
      console.log(error);
      
   })
   }

export const USER_UPDATED_EVENT = "user-updated";
const photoSyncedUids = new Set();

const notifyUserUpdated = () => window.dispatchEvent(new Event(USER_UPDATED_EVENT));

//Restores the photo saved in USERS on other devices
const syncStoredPhoto = async (user) => {
   if (!user.photoURL) return;
   const userDoc = await getUserByEmail(user.email);
   const photoData = userDoc?.data().photoData;
   if (photoData && getCachedProfilePhoto(user.photoURL) !== photoData) setProfilePhoto(user.photoURL, photoData);
}

export const onChangeUser = (setUser) => {

   const auth = getAuth();
   onAuthStateChanged(auth, (user) => {
      const usuario = user ? user : null 
      setUser(usuario)
      if (user && !photoSyncedUids.has(user.uid)) {
         photoSyncedUids.add(user.uid);
         syncStoredPhoto(user).catch((error) => console.log("Error al sincronizar la foto: ", error));
      }
   })
}

export const updateUserDisplayName = async (newName) => {
   const user = getAuth().currentUser;
   const oldName = user.displayName;
   await updateProfile(user, { displayName: newName });
   await updateUserByEmail(user.email, { name: newName });
   await renameUserInAccounts(user.email, oldName, newName, user.photoURL);
   notifyUserUpdated();
}

export const updateUserPhoto = async (dataUrl) => {
   const user = getAuth().currentUser;
   setProfilePhoto(user.photoURL, dataUrl);
   await updateUserByEmail(user.email, { photoData: dataUrl });
   notifyUserUpdated();
}

export const onSignOut = () => {
   const  auth = getAuth();
   auth.signOut()
   .then(() => {
      window.location.href = "/"
      console.log("Sign-out successful.")
   })
}