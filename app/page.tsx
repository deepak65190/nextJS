'use client';
import { useContext } from "react";
import { AuthProvider ,useAuth } from "./context/authContext";
const Home = ()=>{
  const { isAuthenticated, setIsAuthenticated } = useAuth();
  console.log("HELLO hOME")
  return (
        <div className="flex flex-col flex-1 items-center justify-center ">
        <h1>Context API</h1>
        <button className="cursor-pointer border border-red-400 p-2 rounded-md " onClick={() => setIsAuthenticated(!isAuthenticated)}>
          Toggle Authentication
        </button>
        {isAuthenticated ? (
          <p className="text-green-500">User is authenticated</p>
        ) : (
          <p className="text-red-500">User is not authenticated</p>
        )}
      </div>)

}
const HomePage = () => {
    const { toggle, setToggle } = useAuth();
  console.log("HELLO hOME 2")
  return (
    <div className="flex flex-col flex-1 items-center justify-center ">
      <h1>Toggle </h1>
      <button className="cursor-pointer border border-red-400 p-2 rounded-md " onClick={() => setToggle(!toggle)}>
        Toggle Authentication
      </button>
      
    </div>
  );
};

export default function Page() {
  

  return (
    <AuthProvider>
      <Home />
      <HomePage />
    </AuthProvider>
  );
  
}
