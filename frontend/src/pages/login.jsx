
import {useState} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from "axios";

function Login() {
  const location = useLocation();
  const navigate = useNavigate();

  const[logindata,setlogindata]=useState({
    username:"",
    password:""
  })


  async function handlesubmit(e) {
    e.preventDefault();

    try {
        console.log("Sending login data:", logindata);

        const response = await axios.post(
            "http://localhost:5001/api/users/login",
            logindata
        );

        console.log("Login Response:", response.data);

        if (response.data.success) {
          localStorage.setItem("token", response.data.token)
            alert("Successful Login");

            navigate("/dashboard", {
                state: response.data.data
            });
        }

    }
    catch (error) {
        console.log("Error:", error);

        if (error.response) {
            alert(error.response.data.message);
        }
        else {
            alert("Cannot connect to backend");
        }
    }
}
  function handlechange(e){
    setlogindata({
      ...logindata,
      [e.target.name]:e.target.value
    });
  }

  return (
    <>
    <div className="min-h-screen w-full flex items-center justify-center bg-blue-300 p-3">
      <form onSubmit={handlesubmit} className="w-full max-w-md border border-blue-700 bg-white p-4 rounded-xl shadow-md space-y-3">
        <h2 className="text-xl font-bold text-center text-purple-600">LOGIN PAGE</h2>
        <input type="email" required placeholder="Enter your email" name="email" onChange={handlechange} className="w-full border border-blue-700 rounded-md px-3 py-2"/>
        <input type="password" required placeholder="Enter your password" name="password" onChange={handlechange} className="w-full  border border-blue-700 rounded-md px-3 py-2"/>
        <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-md">Submit</button>
      </form>
    </div>
    </>
  );
}

export default Login;
