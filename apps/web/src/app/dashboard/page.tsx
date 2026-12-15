"use client";
import Link from "next/link";
import { useMemo } from "react";
import { ArrowRight, ArrowLeftRight, Bell, CalendarClock, MessageCircle, Sparkles, Star } from "lucide-react";
import { DEMO_ME, DEMO_USERS } from "@/lib/demo-data";
import { rankMatches } from "@/lib/matching";
import type { User } from "@/lib/types";
import { useState } from "react";
import { useApp } from "@/components/AppProvider";
import MatchBadge from "@/components/MatchBadge";
import RequestModal from "@/components/RequestModal";
import { Avatar, SkillRow } from "@/components/SkillChips";
import { EmptyState } from "@/components/States";

export default function DashboardPage() {
  const { user, swaps, notifications, conversations } = useApp();
  const me = user || DEMO_ME;
  const [requestFor, setRequestFor] = useState<User | null>(null);
  const topMatches = useMemo(() => rankMatches(me, DEMO_USERS).slice(0, 3), [me]);
  const upcoming = swaps.filter((s) => ["accepted", "scheduled"].includes(s.status));
  const pending = swaps.filter((s) => s.status === "pending");
  const unreadMsgs = conversations.reduce((n, c) => n + c.unread, 0);
  const unreadNotes = notifications.filter((n) => !n.read).length;

  const stats = [
    { icon: ArrowLeftRight, label: "Active swaps", value: upcoming.length + pending.length, href: "/swaps" },
    { icon: Sparkles, label: "Top match score", value: topMatches[0] ? topMatches[0].score + "%" : "-", href: "/matches" },
    { icon: MessageCircle, label: "Unread messages", value: unreadMsgs, href: "/chat" },
    { icon: Bell, label: "New notifications", value: unreadNotes, href: "/notifications" }
  ];

  return (
    <div className="space-y-8">
      <header className="glass flex flex-col gap-5 rounded-4xl p-6 sm:flex-row sm:items-center">
        <Avatar initials={me.avatar} hue={me.hue} size="lg" />
        <div className="flex-1">
          <h1 className="text-2xl font-extrabold sm:text-3xl">
            {user ? "Welcome back, " + me.name.split(" ")[0] : "Your SkillSwap dashboard"}
          </h1>
          <p className="mt-1 text-sm opacity-75">{me.headline} · {me.location}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm opacity-80">
            <span className="inline-flex items-center gap-1"><Star className="h-4 w-4 fill-amber-300 text-amber-300" aria-hidden />
              {me.rating.toFixed(1)} ({me.reviewsCount} reviews)</span>
            <span>{me.swapsCompleted} swaps completed</span>
            <span>Responds {me.responseTime}</span>
          </p>
          {!user && (
            <p className="mt-3 text-sm">
              You are browsing as a guest with demo data.{" "}
              <Link href="/login" className="font-semibold text-cyan-300 hover:underline">Log in with the demo account</Link>{" "}
              or <Link href="/register" className="font-semibold text-cyan-300 hover:underline">join free</Link>.
            </p>
          )}
        </div>
        <div className="grid gap-3 sm:w-64">
          <SkillRow label="You teach" skills={me.teach} tone="teach" />
          <SkillRow label="You learn" skills={me.learn} tone="learn" />
          <Link href="/profile" className="text-sm font-semibold text-cyan-300 hover:underline">Edit profile and skills</Link>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Your activity">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="glass rounded-4xl p-5 transition hover:-translate-y-0.5 hover:shadow-glow">
            <s.icon className="h-6 w-6 text-cyan-300" aria-hidden />
            <p className="mt-3 text-3xl font-extrabold">{s.value}</p>
            <p className="text-sm opacity-70">{s.label}</p>
          </Link>
        ))}
      </section>

      <section aria-labelledby="upcoming">
        <div className="flex items-center justify-between">
          <h2 id="upcoming" className="flex items-center gap-2 text-xl font-extrabold">
            <CalendarClock className="h-5 w-5 text-cyan-300" aria-hidden /> Upcoming and pending swaps
          </h2>
          <Link href="/swaps" className="flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:underline">
            All swaps <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        {upcoming.length + pending.length === 0 ? (
          <div className="mt-4">
            <EmptyState title="No swaps yet" body="Find a match and send your first swap request — it takes under a minute."
              ctaHref="/matches" ctaLabel="See my matches" />
          </div>
        ) : (
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {[...upcoming, ...pending].slice(0, 4).map((s) => (
              <li key={s.id} className="glass flex items-center gap-4 rounded-4xl p-5">
                <Avatar initials={s.partner.avatar} hue={s.partner.hue} />
                <div className="min-w-0 flex-1">
                  <p className="font-bold">{s.youLearn} with {s.partner.name}</p>
                  <p className="text-sm opacity-70">You teach {s.youTeach} · {s.scheduledFor || "Time to agree"} · {s.mode}</p>
                </div>
                <span className="rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 text-xs font-bold capitalize text-cyan-200">
                  {s.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="top-matches">
        <div className="flex items-center justify-between">
          <h2 id="top-matches" className="flex items-center gap-2 text-xl font-extrabold">
            <Sparkles className="h-5 w-5 text-violet-300" aria-hidden /> Your top matches
          </h2>
          <Link href="/matches" className="flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:underline">
            All matches <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-4 grid gap-4 lg:grid-cols-3">
          {topMatches.map((m) => (
            <li key={m.user.id} className="glass rounded-4xl p-5">
              <div className="flex items-center gap-3">
                <Avatar initials={m.user.avatar} hue={m.user.hue} />
                <div className="min-w-0">
                  <Link href={"/profile/" + m.user.username} className="font-bold hover:text-cyan-300">{m.user.name}</Link>
                  <p className="truncate text-sm opacity-70">{m.user.headline}</p>
                </div>
              </div>
              <div className="mt-3"><MatchBadge score={m.score} /></div>
              <p className="mt-2 text-sm opacity-80">{m.reasons[0]}</p>
              <button onClick={() => setRequestFor(m.user)}
                className="grad-btn mt-4 w-full rounded-full py-2.5 text-sm font-semibold">Request swap</button>
            </li>
          ))}
        </ul>
      </section>

      <RequestModal partner={requestFor} open={!!requestFor} onClose={() => setRequestFor(null)} />
    </div>
  );
}
