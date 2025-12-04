import React from 'react'
import { ArrowRightToLine } from 'lucide-react';
import { signInWithPopup  } from "firebase/auth";
import {provider,auth,db} from '../firebase'
import { useNavigate } from 'react-router-dom';
import { doc , setDoc } from 'firebase/firestore';
import { useAuth } from './AuthWrapper';
import { useEffect } from 'react';

async function createUser(authData){
  const userObject=authData.user;
  const uid= userObject.uid;
  const photoURL=userObject.photoURL;
  const displayName=userObject.displayName;
  const email=userObject.email;

  const date = new Date();
  const timeStamp = date.toLocaleString("en-US", {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
  });

  await setDoc(doc(db,"users"),{
    photoURL,
    displayName,
    email,
    lastSeen: timeStamp,
  })
}

function Login(props) {
  // const setIsLoggedIn=props.setIsLoggedIn;
  const navigate=useNavigate();
  // const {userData}= useAuth();

  // if(userData!=null){
  //   navigate('/');
  // }

  // const { setUserData, userData }=useAuth();

  // useEffect(() => {
  //   // Check if user data exists in localStorage
  //   const storedUser = JSON.parse(localStorage.getItem("user"));
  //   if (storedUser) {
  //     setUserData(storedUser);
  //     // setIsLoggedIn(true);
  //     navigate("/");
  //   }
  // }, []);


      const loginHandler= async ()=>{
        provider.setCustomParameters({
          prompt: "select_account"
        });
        const authData= await signInWithPopup(auth,provider);
        const user = authData.user;
        const { uid, photoURL, displayName,email}= user; // Extract user details properly
        
        
         // Update the context state with user details
        //  console.log("Google user:", authData.user);
        //  setIsLoggedIn(true);
         navigate("/");
         
  // setting user data in the state for using its detail in another component 
        //  setUserData({
        //    id:uid,
        //    profile_pic: photoURL,
        //    email : email,
        //    name: displayName
        //  });

        //  this below green code is used for saving the login details of the user in local browser storage 
        //  const newUserData = {
        //   id: uid,
        //   profile_pic: photoURL,
        //   email: email,
        //   name: displayName
        // };
      

        //  localStorage.setItem("user", JSON.stringify(newUserData));
        //  localStorage.setItem("user", JSON.stringify({ id: "123", name: "John Doe" }));

        // localStorage.removeItem('user');  
         await createUser (authData);
      }

  return <>
  <div className='h-[200px]  bg-rich-green'>
    <div className='inline-flex items-center   space-x-2 ml-[120px] pt-[50px]'>
        <img className="h-[50px]" src="https://img.icons8.com/?size=100&id=16713&format=png&color=000000" alt="whatsappLogo" />
        <div className='align-middle uppercase font-medium text-white'>Whatsapp</div>
    </div>
  </div>
    <div className='h-[calc(100vh-200px)] w-[100vw] bg-[#FAF9F6] flex justify-center items-center relative'>
         <div className='h-[100%] w-[60%]  absolute top-[-60px] bg-white shadow-2xl shadow-black p-[20px] flex flex-col items-center gap-2 justify-center rounded-lg'>
        <img className='w-[70px]' src="https://img.icons8.com/?size=100&id=21602&format=png&color=000000" alt="FingerprintImage" />
        <div className='text-[20px] font-bold pt-[20px]'>Sign In</div>
        <div className='pb-[20  px] text-gray-700 text-center'>Sign In with your google accounts<br></br>to get started</div>
        <button className='flex gap-1 border-2 border-green-500 p-[10px] text-[18px] font-semibold bg-rich-green text-white rounded-lg mt-[20px]' onClick={loginHandler}>
          Sign In with Google
          <ArrowRightToLine className='mt-[3px]'/>
          </button>
         </div>
    </div>
    
   
  </>
}

export default Login