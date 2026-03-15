# 🔐 Логіка Аутентифікації - Детальне Пояснення

## 📋 Загальна схема роботи

```
┌─────────────────────────────────────────────────────────────┐
│                    USER BROWSER                              │
└────────┬────────────────────────────────────────────────────┘
         │
    ┌────▼─────────────────────────────────────┐
    │  AuthProvider (layout.tsx)                │
    │  - Перевіряє стан користувача             │
    │  - Надає useAuth() хук всім компонентам │
    └────┬────────────────────────────────────┘
         │
    ┌────▼────────────────────────────────────────┐
    │  Browser's Supabase Auth State              │
    │  - JWT токен у localStorage                │
    │  - User данні у пам'яті                    │
    └────┬────────────────────────────────────████
         │                              Supabase
    ┌────▼─────────────────────────────────────┐
    │  Компоненти (LoginCard, Page, etc)       │
    │  - Можуть використовувати useAuth()       │
    │  - Можуть їх захистити ProtectedRoute     │
    └─────────────────────────────────────────┘
```

---

## 🧩 Компоненти та їхня роль

### 1. **AuthContext.tsx** - Провайдер аутентифікації

**Що він робить:**

- Трекує, чи користувач залогінен або ні
- Посилає цю інформацію всім іншим компонентам
- Слухає зміни в стані Supabase Auth

**Код:**

```typescript
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null); // Поточний користувач
  const [loading, setLoading] = useState(true); // Завантажується?

  useEffect(() => {
    // Перевіряємо, чи вже є сесія (користувач повертається на сайт)
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Слухаємо зміни (login, logout, sign up)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
```

**Як використовувати:**

```typescript
const { user, loading, signOut } = useAuth();

if (loading) return <div>Завантаження...</div>;
if (user) return <div>Привіт, {user.email}!</div>;
return <div>Ви не залогінені</div>;
```

---

### 2. **LoginCard.tsx** - Компонент входу

**Процес входу:**

1️⃣ **Користувач вводить email і пароль**

```typescript
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
```

2️⃣ **При натисканні кнопки "Вхід"**

```typescript
const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();  // Не перезавантажуємо сторінку

  // Надсилаємо дані в Supabase
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
```

3️⃣ **Supabase перевіряє облікові дані**

- Якщо правильно → повертає `session` з JWT токеном
- Якщо неправильно → повертає помилку

4️⃣ **Якщо успішно → перенаправляємо на головну**

```typescript
if (data.user) {
  router.push("/"); // Перейти на головну сторінку
}
```

**OAuth (Google login):**

```typescript
const handleGoogleLogin = async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
    },
  });
};
```

- Користувач натискає "Вхід з Google"
- Перенаправляється на Google
- Google повертає його на наш `/auth/callback`

---

### 3. **SignupCard.tsx** - Компонент реєстрації

**Процес реєстрації:**

1️⃣ **Користувач вводит email, пароль, підтверджує пароль**

2️⃣ **Перевіряємо паролі**

```typescript
if (password !== confirmPassword) {
  setError("Паролі не совпадают");
  return;
}

if (password.length < 6) {
  setError("Мінімум 6 символів");
  return;
}
```

3️⃣ **Надсилаємо в Supabase**

```typescript
const { data, error } = await supabase.auth.signUp({
  email,
  password,
});
```

4️⃣ **Supabase:**

- ✅ Створює облікові дані в Auth
- ✅ **Тригер автоматично** створює профіль в таблиці `profiles`!

5️⃣ **Показуємо повідомлення про успіх**

```typescript
setSuccess(true);
setTimeout(() => router.push("/login?registered=true"), 2000);
```

---

### 4. **ProtectedRoute.tsx** - Захист сторінок

**Для чого:**

- Блокує доступ до деяких сторінок для незареєстрованих користувачів

**Як використовувати:**

```typescript
// app/profile/page.tsx
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <div>Це вижидима сторінка - видна лише для залогінених!</div>
    </ProtectedRoute>
  );
}
```

**Як працює:**

```typescript
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      // Користувач не залогінений → відправляємо на login
      router.push("/login");
    }
  }, [user, loading]);

  if (loading) return <Spinner />; // Показуємо лоадер
  if (user) return <>{children}</>; // Показуємо контент
  return null;
}
```

---

### 5. **Header.tsx** - Навігація з інформацією про користувача

**Що змінилось:**

- Кнопка "Login" змінюється залежно від стану користувача

```typescript
const { user, signOut } = useAuth();

{
  user ? (
    <>
      <span>{user.email}</span>
      <Button onClick={signOut}>Вихід</Button>
    </>
  ) : (
    <Link href="/login">Вхід</Link>
  );
}
```

---

## 📱 Шлях користувача

### Сценарій 1: Нова реєстрація

```
signup/page.tsx
         ↓
   Вводить email, пароль
         ↓
  Натискає "Зареєструватись"
         ↓
  supabase.auth.signUp()
         ↓
  Supabase: ✅ Облікові дані створені
         ↓
  Тригер: ✅ Профіль автоматично створений
         ↓
  Показуємо: "Реєстрація успішна!"
         ↓
  → Перенаправляємо на /login
```

### Сценарій 2: Вхід

```
login/page.tsx
         ↓
   Вводить email, пароль
         ↓
  Натискає "Вхід"
         ↓
  supabase.auth.signInWithPassword()
         ↓
  Supabase: ✅ Перевіряє облікові дані
         ↓
  Відповідь: JWT токен + User data
         ↓
  Зберігаємо у localStorage
         ↓
  AuthProvider оновлює state
         ↓
  Header показує "Привіт, user@example.com"
         ↓
  → Перенаправляємо на /
```

### Сценарій 3: Вихід

```
Натискаємо кнопку "Вихід"
         ↓
  supabase.auth.signOut()
         ↓
  Очищуємо токен
         ↓
  AuthProvider оновлює state (user = null)
         ↓
  Header показує кнопку "Вхід"
```

### Сценарій 4: Захист сторінки

```
Користувач: "Хочу на /profile"
         ↓
  ProtectedRoute перевіряє user
         ↓
  user = null?
         ↓
  → Перенаправляємо на /login
```

---

## 🔑 Ключові момменти

| Момент               | Що Відбувається                                                                              |
| -------------------- | -------------------------------------------------------------------------------------------- |
| **Регіст.**          | `supabase.auth.signUp()` → Облікові дані в Auth → Тригер створює профіль                     |
| **Вхід**             | `supabase.auth.signInWithPassword()` → JWT токен у localStorage → AuthProvider оновлює state |
| **Вихід**            | `supabase.auth.signOut()` → Токен видалено → AuthProvider встановлює user = null             |
| **Перезавантаження** | `supabase.auth.getSession()` → Перевіряємо localStorage → Відновлюємо сесію                  |
| **OAuth**            | Google → /auth/callback → Supabase обробляє → Користувач залогінен                           |

---

## 🛡️ Безпека

1. **Row Level Security (RLS)** - Користувачи можуть читати лише свій профіль
2. **JWT Токен** - Укажує Supabase, хто це
3. **useAuth()** - Завжди перевіряй, чи користувач залогінений перед показу секретних даних
4. **ProtectedRoute** - Блокує доступ на фронтенді

---

## 📁 Файлова структура

```
src/
├── hooks/
│   └── UseAuth/
│       ├── AuthContext.tsx      ← Провайдер + хук
│       └── index.ts
├── components/
│   ├── LoginCard/               ← Форма входу
│   ├── SignupCard/              ← Форма реєстрації
│   ├── ProtectedRoute/          ← Захист сторінок
│   └── Header/                  ← Навігація з юзером
└── app/
    ├── login/page.tsx           ← Сторінка входу
    ├── signup/page.tsx          ← Сторінка реєстрації
    ├── auth/callback/page.tsx   ← OAuth callback
    └── layout.tsx               ← AuthProvider обертає все
```

---

## 🚀 Як використовувати вже розроблену логіку

### Будь-де в компоненті:

```typescript
const { user, loading } = useAuth();

if (loading) return <Spinner />;
if (user) return <div>Привіт, {user.email}</div>;
return <Link href="/login">Увійдіть</Link>;
```

### Захист сторінки:

```typescript
export default function SecretPage() {
  return (
    <ProtectedRoute>
      <h1>Таємна сторінка</h1>
    </ProtectedRoute>
  );
}
```

### Вихід з облікового запису:

```typescript
const { signOut } = useAuth();

const handleLogout = async () => {
  await signOut();
  // Користувач розлогінений, AuthProvider оновить компоненти
};
```

---

## ❓ Питання та Відповіді

**P: Де зберігається JWT токен?**
О: У `localStorage` браузера. Supabase JS SDK керує цим автоматично.

**P: Як користувач залишається залогінений після перезавантаження?**
О: `supabase.auth.getSession()` перевіряє localStorage при завантаженні.

**P: Як тригер автоматично створює профіль?**
О: При реєстрації є тригер, який слухає `INSERT` в `auth.users`, потім вставляє рядок в `profiles`.

**P: Чи можу я прочитати дані користувача?**
О: Так, через `user` з `useAuth()`:

```typescript
const { user } = useAuth();
console.log(user.email, user.id);
```

**P: Як захистити API запити?**
О: Передавай JWT токен:

```typescript
const { data, error } = await supabase
  .from("profiles")
  .select()
  .eq("id", user.id); // Supabase перевіряє RLS автоматично
```

---

**Готово! Тепер у вас є повна система аутентифікації! 🎉**
