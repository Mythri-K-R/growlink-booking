import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  user_metadata?: {
    display_name?: string;
    phone?: string;
    place?: string;
  };
}

export interface Session {
  access_token: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, displayName: string, phone: string, place: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = 'http://localhost:3001/api/auth';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for session on load
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      setSession({ access_token: storedToken });
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const saveAuthData = (token: string, userData: any) => {
    const formattedUser: User = {
      id: userData.id.toString(),
      email: userData.email,
      user_metadata: {
        display_name: userData.displayName,
        phone: userData.phone,
        place: userData.place,
      }
    };
    
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(formattedUser));
    
    setSession({ access_token: token });
    setUser(formattedUser);
  };

  const signUp = async (email: string, password: string, displayName: string, phone: string, place: string) => {
    try {
      const res = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, displayName, phone, place })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        return { error: new Error(data.error || 'Failed to sign up') };
      }
      
      saveAuthData(data.token, data.user);
      return { error: null };
    } catch (err: any) {
      return { error: err };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        return { error: new Error(data.error || 'Failed to sign in') };
      }
      
      saveAuthData(data.token, data.user);
      return { error: null };
    } catch (err: any) {
      return { error: err };
    }
  };

  const signOut = async () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setSession(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
