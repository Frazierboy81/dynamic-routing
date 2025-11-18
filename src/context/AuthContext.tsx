import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

interface AuthContextType {
    isAuthenticated: boolean;
    login: () => void;
    logout: () => void;
}

export const AuthContext = createContext(null);

interface AuthProviderProps {
    children: React.ReactNode
}

function AuthProvider({children}: AuthProviderProps) {
const [isAuthenticated , setIsAuthenticated] =useState(false);
const navigate = useNavigate()
const login = () => {
    setIsAuthenticated(true);
    navigate("/login")
};
const logout = () => {false};


    return (
        <AuthContext.Provider value={{isAuthenticated, login, logout}}>
        {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider