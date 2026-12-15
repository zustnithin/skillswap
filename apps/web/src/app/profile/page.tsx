"use client";
import { useState } from "react";
import { Plus, Save, Star, Trash2 } from "lucide-react";
import { ALL_SKILLS, CATEGORIES, DEMO_ME } from "@/lib/demo-data";
import { api } from "@/lib/api";
import type { Level, Mode, Skill } from "@/lib/types";
import { useApp } from "@/components/AppProvider";
import { Avatar, SkillRow } from "@/components/SkillChips";

export default function ProfilePage() {
  const { user, updateUser, toast } = useApp();
  const me = user || DEMO_ME;
  const [form, setForm] = useState({
    name: me.name, headline: me.headline, bio: me.bio,
    location: me.location, mode: me.mode as Mode
  });
  const [teach, setTeach] = useState<Skill[]>(me.teach);
  const [learn, setLearn] = useState<Skill[]>(me.learn);
  const [newTeach, setNewTeach] = useState(ALL_SKILLS[0].name);
  const [newLearn, setNewLearn] = useState(ALL_SKILLS[4].name);
  const [level, setLevel] = useState<Level>("Intermediate");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function addSkill(kind: "teach" | "learn") {
    const name = kind === "teach" ? newTeach : newLearn;
    const list = kind === "teach" ? teach : learn;
    if (list.some((x) => x.name === name)) { toast(name + " is already on your list"); return; }
    const meta = ALL_SKILLS.find((s) => s.name === name);
    const skill: Skill = {
      id: kind + "-" + Date.now(), name,
      category: meta?.category || CATEGORIES[0], level
    };
    if (kind === "teach") { setTeach([...teach, skill]); void api.addTeachSkill(name, skill.category); }
    else { setLearn([...learn, skill]); void api.addLearnSkill(name, skill.category); }
    toast("Added " + name + " to your " + kind + " list");
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (form.name.trim().length < 2) { setError("Name is too short."); return; }
    if (!teach.length || !learn.length) { setError("Keep at least one teach and one learn skill — matches depend on both."); return; }
    setBusy(true); setError("");
    const updated = { ...me, ...form, teach, learn };
    await api.updateMe(updated);
    updateUser(updated);
    setBusy(false);
    toast("Profile saved. Your matches have been refreshed.");
  }

  return (
    <div className="space-y-6">
      <header className="glass flex flex-col gap-4 rounded-4xl p-6 sm:flex-row sm:items-center">
        <Avatar initials={me.avatar} hue={me.hue} size="lg" />
        <div>
          <h1 className="text-2xl font-extrabold">{me.name}</h1>
          <p className="text-sm opacity-75">@{me.username} · {me.email || "demo account"} · {me.location}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm opacity-80">
            <Star className="h-4 w-4 fill-amber-300 text-amber-300" aria-hidden />
            {me.rating.toFixed(1)} from {me.reviewsCount} reviews · {me.swapsCompleted} swaps completed
          </p>
          {!user && <p className="mt-2 text-sm text-amber-300">Guest demo profile — log in to persist changes to your account.</p>}
        </div>
      </header>

      <form onSubmit={save} className="grid gap-6 lg:grid-cols-2">
        <section className="glass rounded-4xl p-6" aria-labelledby="details">
          <h2 id="details" className="text-lg font-bold">Profile details</h2>
          <label className="mt-4 block text-sm font-medium">Name
            <input className="field mt-1.5" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </label>
          <label className="mt-4 block text-sm font-medium">Headline
            <input className="field mt-1.5" value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              placeholder="Designer learning Python" />
          </label>
          <label className="mt-4 block text-sm font-medium">Bio
            <textarea className="field mt-1.5 min-h-28 resize-none" value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="How you teach, what you want to achieve, your style..." />
          </label>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">Location
              <input className="field mt-1.5" value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </label>
            <label className="text-sm font-medium">Swap mode
              <select className="field mt-1.5" value={form.mode}
                onChange={(e) => setForm({ ...form, mode: e.target.value as Mode })}>
                <option value="online">Online</option>
                <option value="offline">In person</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </label>
          </div>
          <p className="mt-4 text-sm opacity-70">
            Availability: {me.availability.join(", ")} · Languages: {me.languages.join(", ")}
          </p>
        </section>

        <section className="glass rounded-4xl p-6" aria-labelledby="skills">
          <h2 id="skills" className="text-lg font-bold">Your skills</h2>
          <div className="mt-4 space-y-5">
            <div>
              <SkillRow label="You teach" skills={teach} tone="teach" />
              <ul className="mt-2 space-y-1">
                {teach.map((sk) => (
                  <li key={sk.id} className="flex items-center justify-between rounded-2xl bg-white/5 px-3 py-2 text-sm">
                    {sk.name} <span className="opacity-60">{sk.category} · {sk.level}</span>
                    <button type="button" onClick={() => setTeach(teach.filter((x) => x.id !== sk.id))}
                      className="rounded-full p-1.5 hover:bg-rose-500/20" aria-label={"Remove " + sk.name}>
                      <Trash2 className="h-4 w-4" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex gap-2">
                <select className="field" value={newTeach} onChange={(e) => setNewTeach(e.target.value)} aria-label="Skill to teach">
                  {ALL_SKILLS.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                </select>
                <button type="button" onClick={() => addSkill("teach")}
                  className="grad-btn flex shrink-0 items-center gap-1 rounded-2xl px-4 text-sm font-semibold">
                  <Plus className="h-4 w-4" aria-hidden /> Teach
                </button>
              </div>
            </div>
            <div>
              <SkillRow label="You learn" skills={learn} tone="learn" />
              <ul className="mt-2 space-y-1">
                {learn.map((sk) => (
                  <li key={sk.id} className="flex items-center justify-between rounded-2xl bg-white/5 px-3 py-2 text-sm">
                    {sk.name} <span className="opacity-60">{sk.category} · {sk.level}</span>
                    <button type="button" onClick={() => setLearn(learn.filter((x) => x.id !== sk.id))}
                      className="rounded-full p-1.5 hover:bg-rose-500/20" aria-label={"Remove " + sk.name}>
                      <Trash2 className="h-4 w-4" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex gap-2">
                <select className="field" value={newLearn} onChange={(e) => setNewLearn(e.target.value)} aria-label="Skill to learn">
                  {ALL_SKILLS.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                </select>
                <button type="button" onClick={() => addSkill("learn")}
                  className="grad-btn flex shrink-0 items-center gap-1 rounded-2xl px-4 text-sm font-semibold">
                  <Plus className="h-4 w-4" aria-hidden /> Learn
                </button>
              </div>
            </div>
            <label className="block text-sm font-medium">Level for newly added skills
              <select className="field mt-1.5" value={level} onChange={(e) => setLevel(e.target.value as Level)}>
                {["Beginner", "Intermediate", "Advanced", "Expert"].map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </label>
          </div>
        </section>

        <div className="lg:col-span-2">
          {error && <p role="alert" className="mb-3 rounded-2xl border border-rose-400/40 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-200">{error}</p>}
          <button disabled={busy} className="grad-btn flex items-center gap-2 rounded-full px-7 py-3 font-semibold">
            <Save className="h-4 w-4" aria-hidden /> {busy ? "Saving..." : "Save profile"}
          </button>
        </div>
      </form>
    </div>
  );
}
