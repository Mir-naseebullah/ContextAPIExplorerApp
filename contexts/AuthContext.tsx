import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  userToken: string | null;
  loading: boolean;
  isLoadingAuthState: boolean;
}

interface Props {
  children: ReactNode;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: Props) => {
  const [userToken, setUserToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isLoadingAuthState, setIsLoadingAuthState] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        if (token) setUserToken(token);
      } catch (err: any) {
        console.log('Failed to load token', err.message);
      } finally {
        setIsLoadingAuthState(false);
      }
    };
    loadToken();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      if (email === 'eve.holt@reqres.in' && password === 'cityslicka') {
        const token = 'dummy-token-123';
        setUserToken(token);
        await AsyncStorage.setItem('userToken', token);
      } else {
        throw new Error('Invalid credentials');
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await AsyncStorage.removeItem('userToken');
      setUserToken(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{ login, logout, userToken, loading, isLoadingAuthState }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
