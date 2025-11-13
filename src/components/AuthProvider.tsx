import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  username: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  register: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface StoredUser {
  username: string;
  passwordHash: string;
}

// Simple hash function for demo purposes
// In production, use proper password hashing on the backend
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('expense-tracker-current-user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to load user:', e);
      }
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    const usersData = localStorage.getItem('expense-tracker-users');
    const users: StoredUser[] = usersData ? JSON.parse(usersData) : [];
    
    const user = users.find(u => u.username === username);
    
    if (!user) {
      return false;
    }

    if (user.passwordHash !== simpleHash(password)) {
      return false;
    }

    const currentUser = { username };
    setUser(currentUser);
    localStorage.setItem('expense-tracker-current-user', JSON.stringify(currentUser));
    return true;
  };

  const register = (username: string, password: string): boolean => {
    if (!username || !password) {
      return false;
    }

    if (username.length < 3 || password.length < 4) {
      return false;
    }

    const usersData = localStorage.getItem('expense-tracker-users');
    const users: StoredUser[] = usersData ? JSON.parse(usersData) : [];
    
    // Check if username already exists
    if (users.find(u => u.username === username)) {
      return false;
    }

    const newUser: StoredUser = {
      username,
      passwordHash: simpleHash(password),
    };

    users.push(newUser);
    localStorage.setItem('expense-tracker-users', JSON.stringify(users));

    const currentUser = { username };
    setUser(currentUser);
    localStorage.setItem('expense-tracker-current-user', JSON.stringify(currentUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('expense-tracker-current-user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
