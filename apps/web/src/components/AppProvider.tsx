"use client";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEMO_CONVERSATIONS, DEMO_NOTIFICATIONS, DEMO_SWAPS } from "@/lib/demo-data";
import type { AppNotification, Conversation, Swap, User } from "@/lib/types";
import { ToastStack, type Toast } from "./Toast";

interface AppState {
  user: User | null;
  demoMode: boolean;
  login: (u: User, demo: boolean) => void;
  logout: () => void;
  updateUser: (u: User) => void;
  swaps: Swap[];
  setSwaps: React.Dispatch<React.SetStateAction<Swap[]>>;
  conversations: Conversation[];
  setConversations: React.Dispatch<React.SetStateAction<Conversation[]>>;
  notifications: AppNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<AppNotification[]>>;
  saved: string[];
  toggleSaved: (id: string) => void;
  blocked: string[];
  blockUser: (id: string) => void;
  toast: (msg: string) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
}

const Ctx = createContext<AppState | null>(null);
export function useApp(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppProvider");
  return v;
}

export default function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [demoMode, setDemoMode] = useState(true);
  const [swaps, setSwaps] = useState<Swap[]>(DEMO_SWAPS);
  const [conversations, setConversations] = useState<Conversation[]>(DEMO_CONVERSATIONS);
  const [notifications, setNotifications] = useState<AppNotification[]>(DEMO_NOTIFICATIONS);
  const [saved, setSaved] = useState<string[]>([]);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("skillswap-session");
      if (raw) {
        const parsed = JSON.parse(raw) as { user: User; demo: boolean };
        setUser(parsed.user);
        setDemoMode(parsed.demo);
      }
      const t = localStorage.getItem("skillswap-theme");
      if (t === "light") { setTheme("light"); document.documentElement.classList.add("light"); }
      const sv = localStorage.getItem("skillswap-saved");
      if (sv) setSaved(JSON.parse(sv) as string[]);
    } catch { /* ignore corrupt storage */ }
  }, []);

  const toast = useCallback((msg: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, msg }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3400);
  }, []);

  const login = useCallback((u: User, demo: boolean) => {
    setUser(u); setDemoMode(demo);
    localStorage.setItem("skillswap-session", JSON.stringify({ user: u, demo }));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("skillswap-session");
  }, []);

  const updateUser = useCallback((u: User) => {
    setUser(u);
    localStorage.setItem("skillswap-session", JSON.stringify({ user: u, demo: demoMode }));
  }, [demoMode]);

  const toggleSaved = useCallback((id: string) => {
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem("skillswap-saved", JSON.stringify(next));
      return next;
    });
  }, []);

  const blockUser = useCallback((id: string) => {
    setBlocked((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("light", next === "light");
      localStorage.setItem("skillswap-theme", next);
      return next;
    });
  }, []);

  const value: AppState = {
    user, demoMode, login, logout, updateUser,
    swaps, setSwaps, conversations, setConversations,
    notifications, setNotifications, saved, toggleSaved,
    blocked, blockUser, toast, theme, toggleTheme
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      <ToastStack toasts={toasts} />
    </Ctx.Provider>
  );
}
