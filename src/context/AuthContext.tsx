import React, { createContext, ReactNode, useContext } from 'react';
import { Auth0User } from '../types';

interface AuthContextType {
  user: Auth0User | undefined;
  isLoading: boolean;
  isAuthenticated: boolean;
  loginWithRedirect: () => Promise<void>;
  logout: (returnTo?: string) => void;
  getAccessToken: () => Promise<string>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  // This will be wrapped with actual Auth0Provider in production
  const value: AuthContextType = {
    user: undefined,
    isLoading: false,
    isAuthenticated: false,
    loginWithRedirect: async () => {},
    logout: () => {},
    getAccessToken: async () => '',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};
