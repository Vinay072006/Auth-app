"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import {useRouter} from "next/navigation";
import toast from "react-hot-toast";
import axios from "axios";



export default function loginPage() {
  const router = useRouter();
  const [user,setUser]=React.useState({
    email:"",
    password:""

  });
  const [buttonDisabled,setButtonDisabled]=React.useState(false);
  const [loading,setLoading]=React.useState(false);

const onLogin = async () => {
  try {
    setLoading(true);

    const response = await axios.post("/api/users/login", {
      email: user.email,
      password: user.password,
    });

    toast.success("Login successful");

    router.push(`/profile/${response.data.userId}`);
  } catch (error: any) {
    console.log("Login failed", error.message);
    toast.error("Login failed. Please try again.");
  } finally {
    setLoading(false);
  }
};


  useEffect(()=>{
    if(user.email.length>0 && user.password.length>0){
      setButtonDisabled(false);
    }else{
      setButtonDisabled(true);
    }
  },[user])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1>{loading ? "Loading..." : "Login Page"}</h1>
        <hr/>
          <div>
          <label htmlFor="password" style={{ marginRight: "10px" }}>password:</label>
        <input type="text" id="password" value={user.password} onChange={(e)=>setUser({...user,password:e.target.value})}
        placeholder="password"
         />
         </div>
         <div>

          <label htmlFor="email" style={{ marginRight: "10px" }}>email:</label>
        <input type="text" id="email" value={user.email} onChange={(e)=>setUser({...user,email:e.target.value})}
        placeholder="email"
         />

          </div>

          <button onClick={onLogin}>Login</button> 
          <Link href="/signup">Go to Signup</Link>
    </div>



  );
}