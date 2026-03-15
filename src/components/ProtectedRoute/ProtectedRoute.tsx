"use client";

import { useAuth } from "@/hooks/UseAuth/AuthContext";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
}

/**
 * Компонент ProtectedRoute - захищає сторінки від незареєстрованих користувачів
 * Якщо користувач не залогінений, перенаправляє на сторінку входу
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Чекаємо поки загрузяться дані про користувача
    if (!loading && !user) {
      // Якщо користувач не залогінений, перенаправляємо на login
      router.push("/login");
    }
  }, [user, loading, router]);

  // Показуємо лоадер поки перевіряємо аутентифікацію
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  // Якщо користувач залогінений, показуємо контент
  if (user) {
    return <>{children}</>;
  }

  return null;
}
