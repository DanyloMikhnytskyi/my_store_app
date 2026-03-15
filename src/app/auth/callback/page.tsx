"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

/**
 * Callback сторінка для обробки OAuth (Google) входу
 * Supabase перенаправляє сюди після успішного входу через Google
 */
export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    // Обробляємо callback від Supabase
    supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        // Успішний вхід, перенаправляємо на головну сторінку
        router.push("/");
      }
    });
  }, [router]);

  return (
    <main className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
        <p>Processing login...</p>
      </div>
    </main>
  );
}
