import { useState } from 'react';

export interface AuthUser {
  email: string;
  name: string;
}

const STORAGE_KEY = 'renovalte_user';

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as AuthUser) : null;
  });

  const login = (email: string, nameOrPassword?: string) => {
    const derivedName = (nameOrPassword && !nameOrPassword.includes('@'))
      ? nameOrPassword
      : email.split('@')[0].replace(/[._]/g, ' ');
    const newUser: AuthUser = { email, name: derivedName };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return { user, login, logout, isAuthenticated: user !== null };
}
