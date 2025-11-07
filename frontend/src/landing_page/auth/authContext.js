
import axios from "axios"
import httpStatus from "http-status";
import { useNavigate } from "react-router-dom";
import { createContext,  useState } from "react";

export const AuthContext = createContext({});

const client = axios.create({
  baseURL: "http://localhost:3002/api/v1/users",
})

export const AuthProvider = ({children}) => {

  const [user, setUser] = useState(null);
  const router = useNavigate();
  
  const handleRegister = async (username,email,password) => {
    try{
      let request = await client.post("/register", {
        username,
        email,
        password
      })

      if(request.status === httpStatus.CREATED){
        return request.data.message;
      }

    }catch(e) {
      throw e;
    }
  } 
  const handleLogin = async(email, password) => {
    
    try{
      
      let request = await client.post("/login", {
        email,
        password
        })
        console.log("Login request:", { email, password });
        if(request.status === httpStatus.OK){
          setUser(request.data.user);
          localStorage.setItem("user", JSON.stringify(request.data.user))
          router("/");
          return request.data.message;
        } else {
          console.log("Login failed with status:", request.status);  // Debugging
        }
    }catch(e) {
    throw e;
    }
  }
  const data = { user, setUser, handleLogin, handleRegister};

  return (
    <AuthContext.Provider value={data}>
      {children}
    </AuthContext.Provider>
  )
}
