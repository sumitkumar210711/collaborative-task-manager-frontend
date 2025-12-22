import {useState} from 'react'
import type {JSX} from 'react';
import {Link} from 'react-router-dom'
import './login.css'
import { toast, ToastContainer } from "react-toastify";
import registerUserAPI from '../services/RegisterApi';
import { useNavigate } from 'react-router-dom';


const Register = () : JSX.Element => {

  const navigate = useNavigate();

   const [name, setName] = useState<string>("");
    const [email, setEmail] =useState<string>("");
    const [password, setPassword] = useState<string>("");


const handleRegisterData = async(e:any) =>{
e.preventDefault();
  if(!name || !email || !password){
    toast.error("Please enter all fields")
    return false
  }
  try{
    const registrered = await registerUserAPI({name, email, password});
    console.log("data is inserted", registrered)

  }catch(error){
    console.log("error at data")

  }
  navigate("/login")

}

  return (

    <div className ="login-container">
      <ToastContainer />

      <form className="bg-white p-8 rounded-lg md:w-[40%] lg:w-[30%] w-full space-y-6"
      onSubmit = {handleRegisterData}
      >

       
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Full Name <span className='text-red-500 text-lg'> * </span>
          </label>
          <input
           value={name}
           onChange = {(e)=>
            setName(e.target.value)
         
           }
            type="text"
            placeholder="Write your Name"
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email <span className='text-red-500 text-lg'> * </span>
          </label>
          <input
              value={email}
           onChange = {(e)=>setEmail(e.target.value)}
            type="email"
            placeholder="Write Your Email"
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Password <span className='text-red-500 text-lg'> * </span>
          </label>
          <input
              value={password}
           onChange = {(e)=>setPassword(e.target.value)}
            type="password"
            placeholder="••••••••"
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
        >
          Register
        </button>

        <p className="text-sm text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-green-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
      </div>
 
  );
};

export default Register;
