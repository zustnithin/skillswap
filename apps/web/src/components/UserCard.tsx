"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, Bookmark, Flag, MapPin, MessageCircle, Repeat, Star } from "lucide-react";
import clsx from "clsx";
import type { MatchResult, User } from "@/lib/types";
import { useApp } from "./AppProvider";
import MatchBadge from "./MatchBadge";
import { Avatar, SkillRow } from "./SkillChips";

export default function UserCard({ user, match, onRequest, index = 0 }: {
  user: User; match?: MatchResult; onRequest: (u: User) => void; index?: number;
}) {
  const { saved, toggleSaved, blockUser, toast } = useApp();
  const isSaved = saved.includes(user.id);
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.05, 0.4), duration: 0.35 }}
      className="glass group flex flex-col rounded-4xl p-5 transition hover:-translate-y-1 hover:shadow-glow">
      <div className="flex items-start gap-3">
        <Avatar initials={user.avatar} hue={user.hue} />
        <div className="min-w-0 flex-1">
          <Link href={"/profile/" + user.username} className="flex items-center gap-1.5 font-bold hover:text-cyan-300">
            <span className="truncate">{user.name}</span>
            {user.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-cyan-300" aria-label="Verified" />}
          </Link>
          <p className="line-clamp-2 text-sm opacity-75">{user.headline}</p>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs opacity-65">
            <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden />{user.location}</span>
            <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" aria-hidden />
              {user.rating.toFixed(1)} ({user.reviewsCount})</span>
            <span>{user.swapsCompleted} swaps</span>
            <span className="capitalize">{user.mode}</span>
          </p>
        </div>
        <button onClick={() => { toggleSaved(user.id); toast(isSaved ? "Removed from saved" : "Saved " + user.name.split(" ")[0]); }}
          className="rounded-full p-2 hover:bg-white/10" aria-pressed={isSaved}
          aria-label={(isSaved ? "Unsave " : "Save ") + user.name}>
          <Bookmark className={clsx("h-4 w-4", isSaved && "fill-cyan-300 text-cyan-300")} aria-hidden />
        </button>
      </div>

      {match && (
        <div className="mt-4 rounded-2xl border border-violet-400/25 bg-violet-500/10 p-3">
          <MatchBadge score={match.score} />
          <ul className="mt-2 space-y-1 text-xs opacity-85">
            {match.reasons.slice(0, 3).map((r) => <li key={r}>• {r}</li>)}
          </ul>
        </div>
      )}

      <div className="mt-4 grid gap-3">
        <SkillRow label="Teaches" skills={user.teach} tone="teach" />
        <SkillRow label="Wants to learn" skills={user.learn} tone="learn" />
      </div>

      <div className="mt-5 flex items-center gap-2 pt-1 mt-auto">
        <button onClick={() => onRequest(user)}
          className="grad-btn flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold">
          <Repeat className="h-4 w-4" aria-hidden /> Request swap
        </button>
        <Link href="/chat" className="rounded-full border border-white/15 p-2.5 hover:bg-white/10"
          aria-label={"Message " + user.name}>
          <MessageCircle className="h-4 w-4" aria-hidden />
        </Link>
        <button onClick={() => { blockUser(user.id); toast("Reported and blocked " + user.name.split(" ")[0] + ". Our team will review."); }}
          className="rounded-full border border-white/15 p-2.5 opacity-70 hover:bg-rose-500/20 hover:opacity-100"
          aria-label={"Report and block " + user.name}>
          <Flag className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </motion.article>
  );
}
