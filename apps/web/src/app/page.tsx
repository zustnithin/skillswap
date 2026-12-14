"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, CalendarClock, ChevronDown, MessageCircle, Repeat, Search,
  ShieldCheck, Sparkles, Star, TrendingUp, Users
} from "lucide-react";
import { ALL_SKILLS, DEMO_ME, DEMO_USERS, FAQS, TESTIMONIALS } from "@/lib/demo-data";
import { rankMatches } from "@/lib/matching";
import type { User } from "@/lib/types";
import RequestModal from "@/components/RequestModal";
import UserCard from "@/components/UserCard";

const STEPS = [
  { icon: Sparkles, title: "List teach + learn", body: "Add what you can teach and what you dream of learning, with levels and availability." },
  { icon: Users, title: "Get matched", body: "Our engine finds people whose lists mirror yours and explains every match score." },
  { icon: CalendarClock, title: "Schedule the swap", body: "Send a request, agree a time in chat, and take turns teaching each other." },
  { icon: Star, title: "Review and grow", body: "Rate each session, build your trust score, and unlock even better matches." }
];

export default function LandingPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [requestFor, setRequestFor] = useState<User | null>(null);
  const featured = useMemo(() => rankMatches(DEMO_ME, DEMO_USERS).slice(0, 3), []);
  const popular = [...ALL_SKILLS].sort((a, b) => b.learners - a.learners).slice(0, 12);

  function search(e: React.FormEvent) {
    e.preventDefault();
    router.push("/explore" + (query.trim() ? "?search=" + encodeURIComponent(query.trim()) : ""));
  }

  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="relative pt-8 text-center sm:pt-14">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden />
            12,847 people swapping skills right now
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
            Teach one skill.
            <br />
            <span className="grad-text">Learn another.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base opacity-80 sm:text-lg">
            SkillSwap matches you with someone who teaches what you want to learn
            and wants to learn what you teach. No fees, no courses — just people
            trading knowledge.
          </p>
          <form onSubmit={search} className="glass mx-auto mt-8 flex max-w-2xl items-center gap-2 rounded-full p-2" role="search">
            <Search className="ml-3 h-5 w-5 shrink-0 opacity-60" aria-hidden />
            <label className="sr-only" htmlFor="hero-search">Search a skill to learn</label>
            <input id="hero-search" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="I want to learn Spanish, Guitar, React..."
              className="min-w-0 flex-1 bg-transparent text-sm placeholder:opacity-60 sm:text-base" />
            <button className="grad-btn shrink-0 rounded-full px-5 py-3 text-sm font-semibold">Find matches</button>
          </form>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs opacity-80">
            <span>Popular:</span>
            {popular.slice(0, 5).map((s) => (
              <Link key={s.name} href={"/explore?search=" + encodeURIComponent(s.name)}
                className="rounded-full border border-white/15 px-3 py-1 hover:bg-white/10">{s.name}</Link>
            ))}
          </div>
          <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-4">
            {[
              ["12.8k", "Active swappers"], ["3,921", "Swaps arranged"], ["4.9 / 5", "Average rating"]
            ].map(([v, l]) => (
              <div key={l} className="glass rounded-4xl px-4 py-5">
                <dt className="order-2 text-xs uppercase tracking-widest opacity-60">{l}</dt>
                <dd className="text-2xl font-extrabold sm:text-3xl">{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how">
        <h2 id="how" className="text-center text-3xl font-extrabold sm:text-4xl">How SkillSwap <span className="grad-text">works</span></h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="glass rounded-4xl p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-glow">
                <s.icon className="h-6 w-6 text-white" aria-hidden />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-cyan-300">Step {i + 1}</p>
              <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
              <p className="mt-1.5 text-sm opacity-75">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular skills */}
      <section aria-labelledby="popular">
        <div className="flex items-end justify-between gap-4">
          <h2 id="popular" className="flex items-center gap-2 text-3xl font-extrabold">
            <TrendingUp className="h-7 w-7 text-cyan-300" aria-hidden /> Popular skills
          </h2>
          <Link href="/explore" className="flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:underline">
            Explore all <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {popular.map((s) => (
            <Link key={s.name} href={"/explore?search=" + encodeURIComponent(s.name)}
              className="glass rounded-full px-4 py-2.5 text-sm font-medium transition hover:-translate-y-0.5 hover:shadow-glow">
              {s.name}
              <span className="ml-2 text-xs opacity-60">{s.category} · {s.learners.toLocaleString()} learners</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured users */}
      <section aria-labelledby="featured">
        <h2 id="featured" className="text-3xl font-extrabold">Featured <span className="grad-text">matches for you</span></h2>
        <p className="mt-2 max-w-2xl text-sm opacity-75">
          Scored live by our matching engine against a demo profile (teaches React, learns Spanish).
          Sign up to see matches against your own skills.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((m, i) => (
            <UserCard key={m.user.id} user={m.user} match={m} index={i} onRequest={setRequestFor} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section aria-labelledby="stories">
        <h2 id="stories" className="text-center text-3xl font-extrabold">Swap stories</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="glass rounded-4xl p-6">
              <div className="flex gap-1" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-300 text-amber-300" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-3 text-sm leading-relaxed opacity-90">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">{t.name}
                <span className="block text-xs font-normal opacity-60">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm opacity-75">
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-cyan-300" aria-hidden /> Verified profiles and reviews</span>
          <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4 text-cyan-300" aria-hidden /> Built-in chat and scheduling</span>
          <span className="inline-flex items-center gap-2"><Repeat className="h-4 w-4 text-cyan-300" aria-hidden /> Always free, peer to peer</span>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="mx-auto max-w-3xl">
        <h2 id="faq" className="text-center text-3xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((f, i) => (
            <div key={f.q} className="glass rounded-3xl">
              <button className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold"
                aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {f.q}
                <ChevronDown className={"h-5 w-5 shrink-0 transition " + (openFaq === i ? "rotate-180" : "")} aria-hidden />
              </button>
              {openFaq === i && <p className="px-6 pb-5 text-sm leading-relaxed opacity-80">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="glass relative overflow-hidden rounded-4xl px-6 py-14 text-center">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet-600/25 via-transparent to-cyan-500/25" aria-hidden />
        <h2 className="relative text-3xl font-extrabold sm:text-4xl">Your next skill is <span className="grad-text">one swap away</span></h2>
        <p className="relative mx-auto mt-3 max-w-xl text-sm opacity-80">
          Join free in under a minute. List one skill you can teach and one you want to learn — we handle the matching.
        </p>
        <div className="relative mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/register" className="grad-btn rounded-full px-7 py-3.5 font-semibold">Create free account</Link>
          <Link href="/explore" className="rounded-full border border-white/20 px-7 py-3.5 font-semibold hover:bg-white/10">Browse swappers</Link>
        </div>
      </section>

      <RequestModal partner={requestFor} open={!!requestFor} onClose={() => setRequestFor(null)} />
    </div>
  );
}
