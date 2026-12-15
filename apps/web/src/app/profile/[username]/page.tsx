"use client";
import Link from "next/link";
import { use, useState } from "react";
import { BadgeCheck, Bookmark, CalendarClock, Flag, Languages, MapPin, MessageCircle, Repeat, Star } from "lucide-react";
import clsx from "clsx";
import { DEMO_ME, DEMO_USERS } from "@/lib/demo-data";
import { scoreMatch } from "@/lib/matching";
import { useApp } from "@/components/AppProvider";
import MatchBadge from "@/components/MatchBadge";
import RequestModal from "@/components/RequestModal";
import { Avatar, SkillRow } from "@/components/SkillChips";
import { EmptyState } from "@/components/States";

const REVIEWS = [
  { name: "Recent swap partner", rating: 5, text: "Clear, patient and brilliantly structured. I improved faster in four sessions than in months alone." },
  { name: "Verified learner", rating: 5, text: "Always on time, great materials, and the homework was actually fun." },
  { name: "Swap partner", rating: 4, text: "Excellent teacher. Scheduling took a little back-and-forth, but sessions were worth it." }
];

export default function PublicProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = use(params);
  const { user, saved, toggleSaved, blockUser, toast } = useApp();
  const me = user || DEMO_ME;
  const profile = DEMO_USERS.find((x) => x.username === username);
  const [requestOpen, setRequestOpen] = useState(false);

  if (!profile) {
    return (
      <EmptyState title="Profile not found"
        body={"No swapper with username @" + username + " in the demo directory."}
        ctaHref="/explore" ctaLabel="Explore swappers" />
    );
  }
  const match = scoreMatch(me, profile);
  const isSaved = saved.includes(profile.id);

  return (
    <div className="space-y-6">
      <section className="glass rounded-4xl p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <Avatar initials={profile.avatar} hue={profile.hue} size="lg" />
          <div className="flex-1">
            <h1 className="flex items-center gap-2 text-3xl font-extrabold">
              {profile.name}
              {profile.verified && <BadgeCheck className="h-6 w-6 text-cyan-300" aria-label="Verified" />}
            </h1>
            <p className="mt-1 opacity-80">{profile.headline}</p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm opacity-75">
              <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" aria-hidden />{profile.location} · {profile.mode}</span>
              <span className="inline-flex items-center gap-1"><Star className="h-4 w-4 fill-amber-300 text-amber-300" aria-hidden />
                {profile.rating.toFixed(1)} ({profile.reviewsCount} reviews)</span>
              <span>{profile.swapsCompleted} swaps completed</span>
              <span>Responds {profile.responseTime}</span>
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed opacity-90">{profile.bio}</p>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm opacity-75">
              <span className="inline-flex items-center gap-1.5"><CalendarClock className="h-4 w-4 text-cyan-300" aria-hidden />{profile.availability.join(", ")}</span>
              <span className="inline-flex items-center gap-1.5"><Languages className="h-4 w-4 text-cyan-300" aria-hidden />{profile.languages.join(", ")}</span>
            </p>
          </div>
          <div className="glass shrink-0 rounded-3xl p-4 sm:w-60">
            <MatchBadge score={match.score} />
            <ul className="mt-3 space-y-1.5 text-xs opacity-85">
              {match.reasons.map((r) => <li key={r}>• {r}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <SkillRow label="Teaches" skills={profile.teach} tone="teach" />
          <SkillRow label="Wants to learn" skills={profile.learn} tone="learn" />
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <button onClick={() => setRequestOpen(true)}
            className="grad-btn flex items-center gap-2 rounded-full px-6 py-3 font-semibold">
            <Repeat className="h-4 w-4" aria-hidden /> Request swap
          </button>
          <Link href="/chat" className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold hover:bg-white/10">
            <MessageCircle className="h-4 w-4" aria-hidden /> Message
          </Link>
          <button onClick={() => { toggleSaved(profile.id); toast(isSaved ? "Removed from saved" : "Saved profile"); }}
            aria-pressed={isSaved}
            className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-semibold hover:bg-white/10">
            <Bookmark className={clsx("h-4 w-4", isSaved && "fill-cyan-300 text-cyan-300")} aria-hidden />
            {isSaved ? "Saved" : "Save"}
          </button>
          <button onClick={() => { blockUser(profile.id); toast("Reported and blocked. Our moderation team will review."); }}
            className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-semibold opacity-80 hover:bg-rose-500/20">
            <Flag className="h-4 w-4" aria-hidden /> Report / block
          </button>
        </div>
      </section>

      <section aria-labelledby="reviews">
        <h2 id="reviews" className="text-xl font-extrabold">Reviews from swap partners</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure key={r.text} className="glass rounded-4xl p-5">
              <div className="flex gap-1" aria-label={r.rating + " star rating"}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={"h-4 w-4 " + (i < r.rating ? "fill-amber-300 text-amber-300" : "opacity-30")} aria-hidden />
                ))}
              </div>
              <blockquote className="mt-2.5 text-sm leading-relaxed opacity-90">“{r.text}”</blockquote>
              <figcaption className="mt-3 text-xs font-semibold opacity-70">{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <RequestModal partner={profile} open={requestOpen} onClose={() => setRequestOpen(false)} />
    </div>
  );
}
