import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from '../config/FirebaseAuth'
import { signInWithEmailAndPassword } from 'firebase/auth'
import Swal from "sweetalert2";

function LoginInput() {
  const [email, setEmail] = useState("")
  const [password, setPass] = useState("")
  const navigate = useNavigate()

  function handleInput(e) {
    setEmail(e.target.value)
  }

  function handlePass(e) {
    setPass(e.target.value)
  }

  function loginBtn() {
    // show loading
    Swal.fire({
      title: "Please wait...",
      text: "Checking your credentials",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        Swal.close(); // stop loading
        Swal.fire({
          title: "Welcome 🎉",
          text: "You are successfully logged in",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          navigate("/dashboard") // Page Change After Login
        });
      })
      .catch((error) => {
        Swal.close(); // stop loading
        Swal.fire({
          title: "Login Failed ⚠️",
          text: error.message,
          icon: "error",
        });
      });
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-10 shadow-xl rounded-2xl w-[350px]">
        <h1 className="text-center font-bold text-2xl text-gray-100">Login Page</h1>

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
            className="bg-green-500 hover:bg-green-600 transition-colors py-2 rounded-lg w-full font-semibold"
            onClick={loginBtn}
          >
            Login
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-400">
          Don&apos;t Have an Account?{" "}
          <Link
            to="/signup"
            className="text-blue-400 hover:text-white hover:bg-blue-600 px-2 py-1 rounded transition-colors"
          >
            Signup
          </Link>
        </p>
      </div>
    </div>
  )
}

export default LoginInput
