import React, { createContext, useContext } from 'react';
import { useAuth as useFirebaseAuth } from '../hooks/useAuth'; // renaming to avoid conflict

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const auth = useFirebaseAuth();
    return (
        <AuthContext.Provider value={auth}>
            {auth.loading ? <div>Loading...</div> : children}
        </AuthContext.Provider>
    );
};

// This is the hook components will use
export const useAuth = () => {
    return useContext(AuthContext);
};