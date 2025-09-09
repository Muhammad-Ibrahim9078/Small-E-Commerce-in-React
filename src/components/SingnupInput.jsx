import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import {auth} from '../config/FirebaseAuth'
import Swal from 'sweetalert2';




function SingnupInput() {
const [email, setEmail] = useState("")
  const [password, setPass] = useState("")

  function handleInput(e) {
    setEmail(e.target.value)
  }

  function handlePass(e) {
    setPass(e.target.value)
  }


  
 
     function signUpBtn(){
       createUserWithEmailAndPassword(auth, email, password)
   .then((userCredential) => {
     // Signed up 
     const user = userCredential.user;
    //  console.log(user)
     Swal.fire({
    title: "Please wait...",
    text: "Loading your request",
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });
   })
   .catch((error) => {
    //  console.log(error)
     Swal.fire( "Try Again Some Error" || "This Email is Already Used");
   });
 
     }




  return (
<div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">
  <div className="bg-gray-800 p-10 shadow-xl rounded-2xl w-[350px]">
    <h1 className="text-center font-bold text-2xl text-gray-100">SignUp Page</h1>

    <div className="mt-6">
      <label className="block text-sm mb-2 text-gray-300">Email</label>
      <input 
        type="email" 
        onChange={handleInput}
        value={email}
        placeholder="Enter Valid Email"
        className="pl-2 py-2 w-full border border-gray-700 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
      />
    </div>

    <div className="mt-6">
      <label className="block text-sm mb-2 text-gray-300">Password</label>
      <input 
        type="password" 
        onChange={handlePass}
        value={password}
        placeholder="6 Digit Password"
        className="pl-2 py-2 w-full border border-gray-700 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
      />
    </div>

    <div className="mt-8">
      <button 
        onClick={signUpBtn}
        className="bg-green-500 hover:bg-green-600 transition-colors py-2 rounded-lg w-full font-semibold"
      >
        Signup
      </button>
    </div>

    <p className="mt-6 text-center text-sm text-gray-400">
      Already Have an Account?{" "}
      <Link 
        to="/login" 
        className="text-blue-400 hover:text-white hover:bg-blue-600 px-2 py-1 rounded transition-colors"
      >
        Login
      </Link>
    </p>
  </div>
</div>

  )
}

export default SingnupInput