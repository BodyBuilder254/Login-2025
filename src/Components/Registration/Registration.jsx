
import {signInWithEmailAndPassword, signInWithPopup, createUserWithEmailAndPassword} from "firebase/auth";

import {auth, googleProvider} from "../../Config/Firebase.js";
import { useState } from "react";

import styles from "./Registration.module.css";

function Registration(){
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loginError, setLoginError] = useState("");

async function handleSignUp(){

    try{
       await createUserWithEmailAndPassword(auth, email, password); 
       window.alert("Sign up is successfull !");
    }catch(error){
        console.error(error);
    }
}

async function handleLogin(event){
    event.preventDefault();
    try{
        await signInWithEmailAndPassword(auth, email, password);
        window.alert("Login is successful");
    }catch(error){
        console.error(error.code);
    }
}

async function handleGoogleLogin(event){
    try{
        await signInWithPopup(auth, googleProvider);
        window.alert("Login is successful");
    }catch(error){
        console.error(error);
    }
}

    return(
        <div className={styles.myDiv} >
            <form className={styles.myForm} onSubmit={handleLogin} >
                <input type="text" value={email} onChange={(event)=> setEmail(event.target.value)} placeholder="Enter your Email"/>
                <input type="password" value={password} onChange={(event)=> setPassword(event.target.value)} placeholder="Enter your Password"/>
                <button type="submit">Login</button>
            </form>
            <button onClick={handleSignUp} >Sign Up</button>
            <button>Continue With Google</button>
        </div>
    );
}

export default Registration;
