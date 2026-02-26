import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Loggin =()=>{
   const [input, setInput] = useState({username:"", password:""});
   const [showLogin, setShowLogin] = useState("")
   const navigate = useNavigate();
   const submitForm = async(event)=>{
        event.preventDefault();
        const userObj ={
            username:input.username,
            password:input.password
        }
        
        const http = await fetch('http://localhost:8080/api/login', {
            headers:{'Content-Type':'application/json'},
            method:'post',
            body: JSON.stringify(userObj)
            
        })
        if(http.ok){
            const dataUser = await http.json();
            const dataStored = dataUser.username;
            navigate("/dashboard", {state:{dataStored}})
            return dataStored;
        }else{
            navigate("/")
            setShowLogin("Wrong Username or Password !!!")
        }
   }
   
    return (
        <div className="md:flex md:items-center md:w-full md:h-screen">
            <form onSubmit={submitForm} className="md:w-96 md:mx-auto md:my-auto md:p-6  rounded-md  md:bg-sky-50">
            <div className="md:flex md:flex-col md:gap-4">
                <h1 className="md:pb-1 text-center md:text-2xl md:text-sky-500 font-bold  md:border-black bottom-2">Admin Login Form</h1>
                <h1>Username:</h1>
                <input name={input.username} onChange={(e)=>setInput({...input, username:e.target.value})} className="md:p-2 md:outline-none md:rounded-sm" type="text" placeholder="Username" />
                <h1>Password:</h1>
                <input name={input.password} onChange={(e)=>setInput({...input, password:e.target.value})} className="md:p-2 md:outline-none md:rounded-sm" type="password" placeholder="Password" />
                <button className="md:bg-sky-500 md:p-2 md:rounded-full md:mt-3 border-none text-white" type="submit">Loggin</button>
            </div>
            <div className="text-sky-500 font-bold p-4 pt-8 text-center">{showLogin}</div>
        </form>
        </div>    
    )
}

export default Loggin;