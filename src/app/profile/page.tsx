"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/hooks/UseAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/**
 * ПРИКЛАД: Захищена сторінка профіля
 *
 * Як це працює:
 * 1. ProtectedRoute перевіряє, чи користувач залогінен
 * 2. Якщо ні → перенаправляє на /login
 * 3. Якщо так → показує контент
 */

export default function ProfilePage() {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    // Користувач розлогінений, браузер його перенаправить на /login
  };

  return (
    <ProtectedRoute>
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>

        <div className="grid gap-6 max-w-md">
          {/* Card with user information */}
          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-semibold">{user?.email}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">User ID</p>
                <p className="font-semibold text-sm font-mono">{user?.id}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Created At</p>
                <p className="font-semibold">
                  {user?.created_at
                    ? new Date(user.created_at).toLocaleDateString("en-US")
                    : "N/A"}
                </p>
              </div>

              <Button
                variant="destructive"
                className="w-full mt-4"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </CardContent>
          </Card>

          {/* Card with authentication method */}
          <Card>
            <CardHeader>
              <CardTitle>Login Method</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 mb-2">Type</p>
              <p className="font-semibold">
                {user?.user_metadata?.provider === "google"
                  ? "🔵 Google"
                  : "📧 Email/Password"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Детальна інформація для розробників */}
        <details className="mt-8 p-4 bg-gray-100 rounded">
          <summary className="cursor-pointer font-semibold">
            👨‍💻 Detailed User Information (For Developers)
          </summary>
          <pre className="mt-4 bg-white p-4 rounded overflow-auto text-sm">
            {JSON.stringify(user, null, 2)}
          </pre>
        </details>
      </main>
    </ProtectedRoute>
  );
}
