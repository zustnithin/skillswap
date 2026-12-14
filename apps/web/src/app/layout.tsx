import type { Metadata } from "next";
import "./globals.css";
import AppProvider from "@/components/AppProvider";
import Nav from "@/components/Nav";
import Link from "next/link";
import { Repeat } from "lucide-react";

export const metadata: Metadata = {
  title: "SkillSwap — Teach one skill, learn another",
  description: "Swap skills peer-to-peer: teach what you know, learn what you love. Matching, scheduling, chat and reviews, completely free."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="aurora" aria-hidden />
        <AppProvider>
          <Nav />
          <main className="mx-auto w-full max-w-7xl px-4 pb-28 pt-6 sm:px-6 lg:pb-16">{children}</main>
          <footer className="border-t border-white/10 pb-28 lg:pb-10">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6">
              <span className="flex items-center gap-2 font-extrabold">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500">
                  <Repeat className="h-4 w-4 text-white" aria-hidden />
                </span>
                Skill<span className="grad-text">Swap</span>
              </span>
              <p className="max-w-md text-sm opacity-70">
                Teach one skill, learn another. Knowledge is the only currency here.
              </p>
              <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm opacity-80" aria-label="Footer">
                <Link href="/explore" className="hover:text-cyan-300">Explore</Link>
                <Link href="/matches" className="hover:text-cyan-300">Matches</Link>
                <Link href="/architecture" className="hover:text-cyan-300">Architecture</Link>
                <Link href="/register" className="hover:text-cyan-300">Join free</Link>
              </nav>
              <p className="text-xs opacity-50">Demo build. Demo accounts: demo@skillswap.app / demo1234 and admin@skillswap.app / admin1234</p>
            </div>
          </footer>
        </AppProvider>
      </body>
    </html>
  );
}
