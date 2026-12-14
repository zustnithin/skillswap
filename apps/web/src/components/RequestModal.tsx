"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, Send, X } from "lucide-react";
import { api } from "@/lib/api";
import type { User } from "@/lib/types";
import { useApp } from "./AppProvider";
import { Avatar } from "./SkillChips";

export default function RequestModal({ partner, open, onClose }: {
  partner: User | null; open: boolean; onClose: () => void;
}) {
  const { user, setSwaps, toast } = useApp();
  const [youTeach, setYouTeach] = useState("");
  const [youLearn, setYouLearn] = useState("");
  const [message, setMessage] = useState("");
  const [when, setWhen] = useState("Saturday mornings");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!partner) return null;
  const teachOptions = user?.teach.map((t) => t.name) ?? ["React"];
  const learnOptions = partner.teach.map((t) => t.name);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const teach = youTeach || teachOptions[0];
    const learn = youLearn || learnOptions[0];
    if (!teach || !learn) { setError("Pick both skills for the swap."); return; }
    if (message.trim().length < 10) { setError("Write a short intro (at least 10 characters) so they know your goals."); return; }
    setBusy(true); setError("");
    await api.createSwap(partner!.id, teach, learn, message.trim());
    setSwaps((prev) => [{
      id: "sw-" + Date.now(), partner: partner!, youTeach: teach, youLearn: learn,
      status: "pending", message: message.trim(), scheduledFor: when,
      mode: partner!.mode, createdAt: "Just now", direction: "outgoing"
    }, ...prev]);
    setBusy(false);
    toast("Swap request sent to " + partner!.name.split(" ")[0]);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          role="dialog" aria-modal="true" aria-label={"Request swap with " + partner.name}
          onClick={onClose}>
          <motion.form onSubmit={submit} onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
            className="glass w-full max-w-lg rounded-4xl p-6">
            <div className="flex items-start gap-3">
              <Avatar initials={partner.avatar} hue={partner.hue} />
              <div className="flex-1">
                <h2 className="text-lg font-bold">Swap with {partner.name}</h2>
                <p className="text-sm opacity-70">{partner.headline}</p>
              </div>
              <button type="button" onClick={onClose} className="rounded-full p-2 hover:bg-white/10" aria-label="Close">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium">
                You teach
                <select className="field mt-1.5" value={youTeach || teachOptions[0]}
                  onChange={(e) => setYouTeach(e.target.value)}>
                  {teachOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </label>
              <label className="text-sm font-medium">
                You learn
                <select className="field mt-1.5" value={youLearn || learnOptions[0]}
                  onChange={(e) => setYouLearn(e.target.value)}>
                  {learnOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </label>
            </div>

            <label className="mt-4 block text-sm font-medium">
              <span className="flex items-center gap-1.5"><CalendarClock className="h-4 w-4 text-cyan-300" aria-hidden /> Preferred time</span>
              <select className="field mt-1.5" value={when} onChange={(e) => setWhen(e.target.value)}>
                {partner.availability.concat(["Weekday evenings", "Saturday mornings", "Sunday afternoons"])
                  .filter((v, i, a) => a.indexOf(v) === i)
                  .map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>

            <label className="mt-4 block text-sm font-medium">
              Intro message
              <textarea className="field mt-1.5 min-h-24 resize-none" value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={"Hi " + partner.name.split(" ")[0] + ", I would love to learn... My goal is..."}
                aria-describedby={error ? "req-error" : undefined} />
            </label>
            {error && <p id="req-error" role="alert" className="mt-2 text-sm text-rose-300">{error}</p>}

            <button disabled={busy} className="grad-btn mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3 font-semibold">
              <Send className="h-4 w-4" aria-hidden /> {busy ? "Sending..." : "Send swap request"}
            </button>
            <p className="mt-2 text-center text-xs opacity-60">Free forever. No payment, just your time and expertise.</p>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
