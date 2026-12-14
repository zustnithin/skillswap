"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeftRight, Bell, Compass, LayoutDashboard, LogOut, Menu, MessageCircle,
  Moon, Repeat, Shield, Sparkles, Sun, UserRound, X
} from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { useApp } from "./AppProvider";
import { Avatar } from "./SkillChips";

const LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/matches", label: "Matches", icon: Sparkles },
  { href: "/swaps", label: "Swaps", icon: ArrowLeftRight },
  { href: "/chat", label: "Chat", icon: MessageCircle },
  { href: "/notifications", label: "Alerts", icon: Bell },
  { href: "/profile", label: "Profile", icon: UserRound }
];

export default function Nav() {
  const { user, logout, notifications, theme, toggleTheme, demoMode } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="SkillSwap home">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-glow">
              <Repeat className="h-5 w-5 text-white" aria-hidden />
            </span>
            <span className="text-lg font-extrabold tracking-tight">Skill<span className="grad-text">Swap</span></span>
          </Link>
          {demoMode && user && (
            <span className="hidden rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300 sm:inline">
              Demo mode
            </span>
          )}
          <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href}
                className={clsx("relative rounded-full px-3.5 py-2 text-sm font-medium transition hover:bg-white/10",
                  pathname === l.href && "bg-white/10 text-cyan-300")}
                aria-current={pathname === l.href ? "page" : undefined}>
                {l.label}
                {l.href === "/notifications" && unread > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-pink-500 px-1 text-[10px] font-bold text-white">{unread}</span>
                )}
              </Link>
            ))}
            {user?.isAdmin && (
              <Link href="/admin" className={clsx("flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium hover:bg-white/10",
                pathname === "/admin" && "bg-white/10 text-cyan-300")}>
                <Shield className="h-4 w-4" aria-hidden /> Admin
              </Link>
            )}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={toggleTheme} className="rounded-full border border-white/15 p-2.5 hover:bg-white/10"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
              {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
            </button>
            {user ? (
              <>
                <Link href="/profile" className="hidden items-center gap-2 rounded-full border border-white/15 py-1 pl-1 pr-3 hover:bg-white/10 sm:flex">
                  <Avatar initials={user.avatar} hue={user.hue} size="sm" />
                  <span className="max-w-28 truncate text-sm font-medium">{user.name}</span>
                </Link>
                <button onClick={() => { logout(); router.push("/"); }}
                  className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm opacity-80 hover:bg-white/10 hover:opacity-100 sm:flex">
                  <LogOut className="h-4 w-4" aria-hidden /> Log out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="rounded-full px-4 py-2 text-sm font-medium hover:bg-white/10">Log in</Link>
                <Link href="/register" className="grad-btn rounded-full px-4 py-2 text-sm font-semibold">Get started</Link>
              </>
            )}
            <button className="rounded-full border border-white/15 p-2.5 lg:hidden" onClick={() => setOpen(!open)}
              aria-expanded={open} aria-label="Toggle menu">
              {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-white/10 px-4 py-3 lg:hidden" aria-label="Mobile">
            <div className="grid grid-cols-2 gap-1">
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-medium hover:bg-white/10">
                  <l.icon className="h-4 w-4 text-cyan-300" aria-hidden /> {l.label}
                </Link>
              ))}
              <Link href="/architecture" onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-medium hover:bg-white/10">
                <Sparkles className="h-4 w-4 text-cyan-300" aria-hidden /> Architecture
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Mobile bottom navigation */}
      <nav className="fixed inset-x-3 bottom-3 z-50 lg:hidden" aria-label="Bottom">
        <div className="glass mx-auto flex max-w-md items-center justify-around rounded-full px-2 py-2">
          {LINKS.slice(0, 5).map((l) => (
            <Link key={l.href} href={l.href}
              className={clsx("flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10px] font-medium",
                pathname === l.href ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white" : "opacity-75")}
              aria-current={pathname === l.href ? "page" : undefined}>
              <l.icon className="h-5 w-5" aria-hidden />
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
