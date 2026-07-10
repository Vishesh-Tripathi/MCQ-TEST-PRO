import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "../types";
import { fetchMe, loginRequest, registerRequest, resendOtpRequest, verifyOtpRequest } from "../api/auth";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<string>;
  verifyOtp: (email: string, otp: string) => Promise<void>;
  resendOtp: (email: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    fetchMe()
      .then(setUser)
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);

  async function login(email: string, password: string) {
    const { token, user } = await loginRequest(email, password);
    localStorage.setItem("token", token);
    setUser(user);
  }

  async function register(name: string, email: string, password: string) {
    const { email: pendingEmail } = await registerRequest(name, email, password);
    return pendingEmail;
  }

  async function verifyOtp(email: string, otp: string) {
    const { token, user } = await verifyOtpRequest(email, otp);
    localStorage.setItem("token", token);
    setUser(user);
  }

  async function resendOtp(email: string) {
    await resendOtpRequest(email);
  }

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, verifyOtp, resendOtp, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
