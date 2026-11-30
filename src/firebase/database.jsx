import { initializeApp } from "firebase/app";
import { getFirestore, addDoc, collection, where, query, getDocs, updateDoc, runTransaction } from "firebase/firestore";
import { planAccountRemoval } from "../utils/accountRemoval";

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
export const db = getFirestore(app);

export const removeAccountForOwner = (accountRef, email, expectedAction) =>
    runTransaction(db, async (transaction) => {
        const snapshot = await transaction.get(accountRef);
        const plan = planAccountRemoval(snapshot.exists() ? snapshot.data() : null, email, expectedAction);
        if (plan.action === "leave") {
            transaction.update(accountRef, { owners: plan.remainingOwners });
        } else {
            transaction.delete(accountRef);
        }
        return plan.action;
    });

//Create user in database
export const createUser = (user) => {
    addDoc(collection(db, "USERS"), user)
    .then(result => console.log("result: ", result))
    .catch(error => console.log("Error: ",error))
}


//Verify if user exist in the database
export const ExistUserInDataBase = async (email) => {
   try{
    const q = query(collection(db, "USERS"), where("email", "==", email))
   const docs = await getDocs(q)
   console.log("QUERY: ",docs, "Empty:", docs.empty)
   return !docs.empty;
   }catch(e){
    console.log("Error en la query: ", e);
    return false;
   }
}

//create account in database
export const createAccount = (account) => {
    addDoc(collection(db, "ACCOUNTS"), account)
    .then(result => console.log("result: ", result))
    .catch(error => console.log("Error: ",error))
}

export const ExistAccountInDataBase = async (id) => {
    try{
    const q = query(collection(db, "ACCOUNTS"), where("id", "==", id))
    const docs = await getDocs(q)
    console.log("QUERY: ",docs, "Empty:", docs.empty)
    return !docs.empty;
    }catch(e){
     console.log("Error en la query: ", e);
     return false;
    }
 }

export const getUserByEmail = async (email) => {
    const docs = await getDocs(query(collection(db, "USERS"), where("email", "==", email)))
    return docs.empty ? null : docs.docs[0]
}

export const updateUserByEmail = async (email, data) => {
    const userDoc = await getUserByEmail(email)
    if (userDoc) await updateDoc(userDoc.ref, data)
}

//Replace the name in the movements and loans that the user created
export const renameUserInAccounts = async (email, oldName, newName, oldPhotoURL) => {
    const docs = await getDocs(query(collection(db, "ACCOUNTS"), where("owners", "array-contains", email)))

    await Promise.all(docs.docs.map((accountDoc) => {
        const data = accountDoc.data()
        const update = {}

        if (Array.isArray(data.movements)) {
            const movements = data.movements.map((movement) =>
                movement.user === oldName && movement.userPhoto === oldPhotoURL ? { ...movement, user: newName } : movement
            )
            if (movements.some((movement, index) => movement !== data.movements[index])) update.movements = movements
        }

        if (Array.isArray(data.loans)) {
            const loans = data.loans.map((loan) =>
                loan.userEmail === email ? { ...loan, user: newName } : loan
            )
            if (loans.some((loan, index) => loan !== data.loans[index])) update.loans = loans
        }

        return Object.keys(update).length > 0 ? updateDoc(accountDoc.ref, update) : null
    }))
}
