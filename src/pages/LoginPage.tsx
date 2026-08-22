import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import { useAuthStore } from "../stores/authStore";

const REFRESH_TOKEN_KEY = "sprintdesk_refresh_token";

export default function LoginPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login({ username, password });

      setAuth(
        {
          id: data.id,
          username: data.username,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          image: data.image,
        },
        data.accessToken,
      );

      localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);
      navigate("/dashboard");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      {/* Decorative Background Element */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-[10%] -top-[10%] h-[40%] w-[40%] rounded-full bg-indigo-50/50 blur-3xl" />
        <div className="absolute -right-[10%] -bottom-[10%] h-[40%] w-[40%] rounded-full bg-blue-50/50 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo Section */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-black tracking-tighter text-slate-900">
            SPRINT<span className="text-indigo-600">DESK</span>
          </h1>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.3em] text-slate-400">
            Management Portal
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label 
                htmlFor="username" 
                className="text-[10px] font-black uppercase tracking-widest text-slate-500"
              >
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Enter your username"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label 
                  htmlFor="password" 
                  className="text-[10px] font-black uppercase tracking-widest text-slate-500"
                >
                  Password
                </label>
           
              </div>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                required
              />
            </div>

            {error && (
              <div className="rounded-lg border border-rose-100 bg-rose-50 p-3 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wide text-rose-600">
                  {error}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full overflow-hidden rounded-xl bg-indigo-600 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 active:scale-[0.98] disabled:opacity-50"
            >
              <span className="relative z-10">
                {loading ? "Authenticating..." : "Sign In to Workspace"}
              </span>
              <div className="absolute inset-0 z-0 translate-y-full bg-indigo-800 transition-transform group-hover:translate-y-0" />
            </button>
          </form>

          {/* Demo Credentials Helper */}
          <div className="mt-8 border-t border-slate-100 pt-6 text-center">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Demo Access
            </p>
            <div className="mt-2 flex justify-center gap-4 text-[10px] font-medium text-slate-500">
              <span>User: <code className="font-bold text-slate-700">emilys</code></span>
              <span>Pass: <code className="font-bold text-slate-700">emilyspass</code></span>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-8 flex justify-center gap-6">
          <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600">
            Privacy Policy
          </button>
          <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600">
            Terms of Service
          </button>
        </div>
      </div>
    </main>
  );
}