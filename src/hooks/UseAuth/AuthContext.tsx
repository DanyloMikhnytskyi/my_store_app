"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { supabase } from "@/lib/supabase";
import { User } from "@supabase/supabase-js";

/**
 * AuthContext - Provides authentication state to the entire application
 *
 * Usage:
 * const { user, loading, signOut } = useAuth();
 */
interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

// Створюємо контекст з дефолтним значенням
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Провайдер компонент - обертає весь додаток
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Перевіряємо, чи користувач вже залогінений
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Слухаємо зміни в стані аутентифікації
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Очищуємо підписку при розмонтуванні
    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// Хук для використання контексту
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth повинен використовуватись всередині AuthProvider");
  }
  return context;
}
