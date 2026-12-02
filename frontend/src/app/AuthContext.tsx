import { createContext, useContext, useMemo, useState, useEffect, ReactNode } from "react";
import { apiRequest } from "../api/client";
import { DEMO_ACCOUNTS } from "../constants/messMenu";

export type Role = "student" | "mess_admin" | "super_admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  messId?: string;
  studentId?: string;
  course?: string;
  section?: string;
  hostel?: string;
}

interface AuthValue {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<User>;
  demoLogin: (role: Role) => Promise<User>;
  registerStudent: (data: { name: string; email: string; password: string; studentId?: string; course?: string; hostel?: string }) => Promise<User>;
  logout: () => Promise<void>;
  setUser: (u: User | null) => void;
}

const AuthContext = createContext<AuthValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function checkCurrent() {
      try {
        const res = await apiRequest<{ success: boolean; data: { user: User } }>("/auth/me");
        if (mounted && res.data?.user) {
          setUser(res.data.user);
        }
      } catch {
        if (mounted) setUser(null);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    checkCurrent();
    return () => {
      mounted = false;
    };
  }, []);

  const login = async (email: string, pass: string): Promise<User> => {
    const res = await apiRequest<{ success: boolean; data: { user: User; token: string } }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password: pass })
    });
    const loggedUser = res.data.user;
    setUser(loggedUser);
    return loggedUser;
  };

  const demoLogin = async (role: Role): Promise<User> => {
    const creds = DEMO_ACCOUNTS[role];
    return login(creds.email, creds.password);
  };

  const registerStudent = async (data: {
    name: string;
    email: string;
    password: string;
    studentId?: string;
    course?: string;
    hostel?: string;
  }): Promise<User> => {
    const res = await apiRequest<{ success: boolean; data: { user: User; token: string } }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data)
    });
    const createdUser = res.data.user;
    setUser(createdUser);
    return createdUser;
  };

  const logout = async () => {
    try {
      await apiRequest("/auth/logout", { method: "POST" });
    } catch {
      // Ignore network errors on logout
    }
    localStorage.removeItem("nourishnet.user");
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, loading, login, demoLogin, registerStudent, logout, setUser }),
    [user, loading]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider");
  return value;
}
