"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Repeat } from "lucide-react";
import { ALL_SKILLS } from "@/lib/demo-data";
import { api } from "@/lib/api";
import { useApp } from "@/components/AppProvider";

export default function RegisterPage() {
  const router = useRouter();
  const { login, toast } = useApp();
  const [form, setForm] = useState({ name: "", email: "", password: "", teach: "React", learn: "Spanish" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (form.name.trim().length < 2) { setError("Please enter your name."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError("Enter a valid email address."); return; }
    if (form.password.length < 8) { setError("Password must be at least 8 characters."); return; }
    if (form.teach === form.learn) { setError("Pick different skills to teach and learn — that is the swap."); return; }
    setBusy(true); setError("");
    const r = await api.register(form.name.trim(), form.email.trim(), form.password);
    const teachMeta = ALL_SKILLS.find((s) => s.name === form.teach);
    const learnMeta = ALL_SKILLS.find((s) => s.name === form.learn);
    await api.addTeachSkill(form.teach, teachMeta?.category || "Programming");
    await api.addLearnSkill(form.learn, learnMeta?.category || "Languages");
    const user = {
      ...r.data,
      teach: [{ id: "t1", name: form.teach, category: teachMeta?.category || "Programming", level: "Intermediate" as const }],
      learn: [{ id: "l1", name: form.learn, category: learnMeta?.category || "Languages", level: "Beginner" as const }]
    };
    login(user, r.usingDemo);
    toast("Account created. Welcome to SkillSwap, " + form.name.split(" ")[0] + "!");
    router.push("/matches");
  }

  return (
    <div className="mx-auto max-w-lg pt-6">
      <form onSubmit={submit} className="glass rounded-4xl p-7" noValidate>
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-glow">
          <Repeat className="h-6 w-6 text-white" aria-hidden />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold">Start swapping free</h1>
        <p className="mt-1 text-sm opacity-75">One skill you teach, one you learn. That is the whole deal.</p>

        <label className="mt-6 block text-sm font-medium">Full name
          <input className="field mt-1.5" autoComplete="name" value={form.name} onChange={set("name")} placeholder="Ada Lovelace" required />
        </label>
        <label className="mt-4 block text-sm font-medium">Email
          <input type="email" className="field mt-1.5" autoComplete="email" value={form.email} onChange={set("email")} placeholder="you@example.com" required />
        </label>
        <label className="mt-4 block text-sm font-medium">Password
          <input type="password" className="field mt-1.5" autoComplete="new-password" value={form.password} onChange={set("password")} placeholder="At least 8 characters" required />
        </label>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">I can teach
            <select className="field mt-1.5" value={form.teach} onChange={set("teach")}>
              {ALL_SKILLS.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium">I want to learn
            <select className="field mt-1.5" value={form.learn} onChange={set("learn")}>
              {ALL_SKILLS.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
            </select>
          </label>
        </div>
        {error && <p role="alert" className="mt-3 rounded-2xl border border-rose-400/40 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-200">{error}</p>}
        <button disabled={busy} className="grad-btn mt-6 w-full rounded-full py-3 font-semibold">
          {busy ? "Creating account..." : "Create free account"}
        </button>
        <p className="mt-4 text-center text-sm opacity-75">
          Already swapping? <Link href="/login" className="font-semibold text-cyan-300 hover:underline">Log in</Link>
        </p>
      </form>
    </div>
  );
}
