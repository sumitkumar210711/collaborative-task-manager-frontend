import {useState} from 'react';
import type {JSX} from 'react'
import {Link, useNavigate} from 'react-router-dom';
import './login.css'
import { toast, ToastContainer} from 'react-toastify';
import loginUserAPI from '../services/LoginApi';

const Login = (): JSX.Element => {

  const navigate = useNavigate();

  const [email, setEmail] =useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLogin = async(e:any)=>{
    e.preventDefault()

    if(!email || !password){
      toast.error("Please enter email and password")
      return false
    }
    navigate("/dashboard")

    try{
    const loginUser = await loginUserAPI({email, password});
     toast.success("User Successfully logged in", loginUser);

     
    }catch(error:any){
      console.log("Error at login user", error)
    }

  }


  return (
    <div className="login-container">
      <ToastContainer />
      
    <form className="bg-white p-8 rounded-lg shadow-md md:w-[40%] lg:w-[30%] w-full space-y-6"
    onSubmit ={handleLogin}
    >
        <div>
          <label className="block text-md font-medium text-gray-700">
            Email
          </label>
          <input
          value={email}
          onChange = {(e)=> setEmail(e.target.value)}
            type="email"
            placeholder="Write your email"
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-md font-medium text-gray-700">
            Password
          </label>
          <input
           value={password}
          onChange = {(e)=> setPassword(e.target.value)}
            type="password"
            placeholder="••••••••"
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Login
        </button>

        <p className="text-sm text-center text-gray-600">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </form>
      </div>
    
  )
}

export default Login;