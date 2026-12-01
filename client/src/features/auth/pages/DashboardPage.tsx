import { useNavigate } from "react-router-dom";
import { LogOut, User } from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { useLogout } from "../hooks/useAuthMutations";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { data: user } = useAuth();
  const logoutMutation = useLogout();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      navigate("/login", { replace: true });
    } catch {
      // Keep the user signed in if the server logout request fails.
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between border-b bg-white px-6 py-4">
        <h1 className="text-xl font-bold text-brand-600">
          SupportIQ
        </h1>

        <button
          onClick={handleLogout}
          disabled={logoutMutation.isPending}
          className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-slate-50 disabled:opacity-50"
        >
          <LogOut size={17} />
          {logoutMutation.isPending ? "Logging out..." : "Logout"}
        </button>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="rounded-2xl border bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-brand-50 p-3 text-brand-600">
              <User size={24} />
            </div>

            <div>
              <h2 className="text-2xl font-semibold">
                Welcome, {user?.name}
              </h2>
              <p className="text-sm text-slate-500">
                You're successfully authenticated.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-2 text-sm text-slate-600">
            <p>Email: {user?.email}</p>
            <p>Role: {user?.role}</p>
          </div>

          <p className="mt-8 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
            This is a temporary dashboard. We'll replace it with the
            complete SupportIQ interface in Phase 3.
          </p>
        </div>
      </section>
    </main>
  );
}