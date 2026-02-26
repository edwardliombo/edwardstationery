import { Navigate } from "react-router-dom";

const Auth = ({ children })=>{
    const isProtected = localStorage.getItem("token");
    if(!isProtected){
        return <Navigate to="/dashboard" replace />
    }
    return children;
}

export default Auth;