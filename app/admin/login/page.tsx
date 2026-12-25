import LoginForm from "@/components/admin/LoginForm";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="mb-8 text-4xl font-bold">Admin login</h1>
      {isSupabaseConfigured ? (
        <LoginForm />
      ) : (
        <p className="text-gray-400">Supabase is not configured. Add the variables from .env.example to .env.local, then restart the server.</p>
      )}
    </div>
  );
}
