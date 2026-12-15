"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, Repeat } from "lucide-react";
import { api } from "@/lib/api";
import { useApp } from "@/components/AppProvider";

export default function LoginPage() {
  const router = useRouter();
  const { login, toast } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("Enter a valid email address."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setBusy(true); setError("");
    try {
      const r = await api.login(email.trim(), password);
      login(r.data, r.usingDemo);
      toast("Welcome back, " + r.data.name.split(" ")[0] + (r.usingDemo ? " (demo mode)" : ""));
      router.push(r.data.isAdmin ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed. Please retry.");
    } finally { setBusy(false); }
  }

  function fillDemo(admin = false) {
    setEmail(admin ? "admin@skillswap.app" : "demo@skillswap.app");
    setPassword(admin ? "admin1234" : "demo1234");
    setError("");
  }

  return (
    <div className="mx-auto max-w-md pt-6">
      <form onSubmit={submit} className="glass rounded-4xl p-7" noValidate>
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-glow">
          <Repeat className="h-6 w-6 text-white" aria-hidden />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold">Welcome back</h1>
        <p className="mt-1 text-sm opacity-75">Log in to your swaps, matches and messages.</p>

        <label className="mt-6 block text-sm font-medium">
          Email
          <input type="email" autoComplete="email" className="field mt-1.5" value={email}
            onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
        </label>
        <label className="mt-4 block text-sm font-medium">
          Password
          <span className="relative mt-1.5 block">
            <input type={show ? "text" : "password"} autoComplete="current-password"
              className="field pr-11" value={password}
              onChange={(e) => setPassword(e.target.value)} placeholder="Your password" required />
            <button type="button" onClick={() => setShow(!show)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 hover:bg-white/10"
              aria-label={show ? "Hide password" : "Show password"}>
              {show ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
            </button>
          </span>
        </label>
        {error && <p role="alert" className="mt-3 rounded-2xl border border-rose-400/40 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-200">{error}</p>}
        <button disabled={busy} className="grad-btn mt-6 w-full rounded-full py-3 font-semibold">
          {busy ? "Logging in..." : "Log in"}
        </button>
        <p className="mt-4 text-center text-sm opacity-75">
          New to SkillSwap? <Link href="/register" className="font-semibold text-cyan-300 hover:underline">Create an account</Link>
        </p>
      </form>

      <div className="glass mt-4 rounded-4xl p-5 text-sm">
        <p className="font-semibold">Demo seed accounts</p>
        <p className="mt-1 opacity-70">Works instantly when the API is offline. Demo credentials only — never use in production.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => fillDemo(false)} className="rounded-full border border-white/20 px-4 py-2 font-medium hover:bg-white/10">
            demo@skillswap.app / demo1234
          </button>
          <button onClick={() => fillDemo(true)} className="rounded-full border border-white/20 px-4 py-2 font-medium hover:bg-white/10">
            admin@skillswap.app / admin1234
          </button>
        </div>
      </div>
    </div>
  );
}
