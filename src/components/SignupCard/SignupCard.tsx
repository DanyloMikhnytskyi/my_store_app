"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export function SignupCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Валідація паролів
    if (password !== confirmPassword) {
      setError("Паролі не збігаються");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Пароль повинен мати мінімум 6 символів");
      setLoading(false);
      return;
    }

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      if (data.user) {
        setSuccess(true);
        // Очищуємо форму
        setEmail("");
        setPassword("");
        setConfirmPassword("");

        // Показуємо повідомлення про успіх на 2 секунди
        setTimeout(() => {
          // Перенаправляємо на сторінку входу
          router.push("/login?registered=true");
        }, 2000);
      }
    } catch (err) {
      setError("Помилка при реєстрації");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Create new account</CardTitle>
        <CardDescription>Sign up below to create your account</CardDescription>
        <CardAction>
          <Link href="/login">
            <Button variant="link">Login</Button>
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        {success && (
          <div className="p-3 mb-4 bg-green-100 text-green-700 rounded text-sm">
            ✓ Реєстрація успішна! Перенаправляємо на сторінку входу...
          </div>
        )}
        <form onSubmit={handleSignup}>
          <div className="flex flex-col gap-6">
            {error && (
              <div className="p-3 bg-red-100 text-red-700 rounded text-sm">
                {error}
              </div>
            )}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading || success}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Пароль</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading || success}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirm-password">Підтвердіть пароль</Label>
              <Input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={loading || success}
              />
            </div>
          </div>
          <Button
            type="submit"
            className="w-full mt-6"
            disabled={loading || success}
          >
            {loading ? "Реєстрація..." : "Зареєструватись"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
