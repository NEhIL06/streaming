/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { connectToDb } from '@/lib/ds';
import { useRouter } from 'next/navigation';
import React ,{useState }from 'react'
function Login() {

    const [email, setEmail] = useState("");
    const [password,usePassword] = useState("");
    const [error,setError] = useState("")
    const router = useRouter();
    
    const handleSubmit = async(e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        await connectToDb();

        try {
            const res = await fetch("/api/auth/register",{
                method:"POST",
                headers:{"content-type" : "application.json"},
                body:JSON.stringify({email,password})
            })

            if(!res.ok){
                setError("registration failed")
            }

            router.push("/login")
        } catch (error) {
            return error;
        }
    }

  return (
    <div>
      
    </div>
  )
}

export default Login
