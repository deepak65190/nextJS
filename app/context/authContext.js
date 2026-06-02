import {createContext ,useState ,useContext} from 'react';
const AuthContext=createContext();
const AuthProvider=({children})=>{
    const [isAuthenticated,setIsAuthenticated]=useState(false);
    const [toggle,setToggle]=useState(false);
    return(
        <AuthContext.Provider value={{isAuthenticated,setIsAuthenticated,toggle,setToggle}}>
            {children}
        </AuthContext.Provider>
    )

}

const useAuth=()=>{
    return useContext(AuthContext);
}
export {AuthProvider,useAuth};