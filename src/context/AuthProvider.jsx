import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { AuthContext } from "./AuthContext";
import { auth } from "../firebase/firebase.config";
import { useEffect, useState } from "react";


const AuthProvider = ({children}) => {
      const [user, setUser] = useState(null);
      const [loading, setLoading] = useState(true);

      const signUpUser = (email, password) =>{
            setLoading(true)
            return createUserWithEmailAndPassword(auth, email, password)
      }

      const signInUser = (email, password) =>{
            setLoading(true)
            return signInWithEmailAndPassword(auth, email, password)
      }


      //observer
      useEffect(()=>{
            const unSubscribe = onAuthStateChanged(auth, currentUser =>{
                  console.log('observer', currentUser)
                  setUser(currentUser);
                  setLoading(false);
            });
            
            return ()=>{
                  unSubscribe();
            }
      }, [])

      const authInfo ={
            user,
            loading,
            signUpUser,
            signInUser,


      }

      return (
            <AuthContext value ={authInfo}>
                  {children}
            </AuthContext>
      );
};

export default AuthProvider;