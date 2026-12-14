import { DEMO_ADMIN, DEMO_ADMIN_STATS, DEMO_CONVERSATIONS, DEMO_ME, DEMO_NOTIFICATIONS, DEMO_SWAPS, DEMO_USERS } from "./demo-data";
import { rankMatches } from "./matching";
import type { AdminStats, AppNotification, Conversation, MatchResult, Message, Swap, User } from "./types";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

/**
 * API client for the SkillSwap backend.
 * Every call tries the real API first (short timeout) and falls back to
 * demo data when the API is offline, so the UI is always usable.
 * `usingDemo` in results tells the UI to show the demo-mode banner.
 */
let token: string | null = null;
export function setToken(t: string | null) { token = t; }

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(API_URL + path, {
      ...init,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
        ...(init?.headers || {})
      }
    });
    if (!res.ok) throw new Error("API " + res.status);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export interface Result<T> { data: T; usingDemo: boolean }

export const api = {
  async login(email: string, password: string): Promise<Result<User>> {
    try {
      const r = await request<{ user: User; token: string }>("/auth/login", {
        method: "POST", body: JSON.stringify({ email, password })
      });
      setToken(r.token);
      return { data: r.user, usingDemo: false };
    } catch {
      // Demo seed credentials (documented, demo only).
      if (email === "demo@skillswap.app" && password === "demo1234") return { data: DEMO_ME, usingDemo: true };
      if (email === "admin@skillswap.app" && password === "admin1234") return { data: DEMO_ADMIN, usingDemo: true };
      throw new Error("Invalid credentials. Try the demo account below.");
    }
  },

  async register(name: string, email: string, password: string): Promise<Result<User>> {
    try {
      const r = await request<{ user: User; token: string }>("/auth/register", {
        method: "POST", body: JSON.stringify({ name, email, password })
      });
      setToken(r.token);
      return { data: r.user, usingDemo: false };
    } catch {
      return { data: { ...DEMO_ME, name, email, username: email.split("@")[0] }, usingDemo: true };
    }
  },

  async me(): Promise<Result<User>> {
    try { return { data: await request<User>("/users/me"), usingDemo: false }; }
    catch { return { data: DEMO_ME, usingDemo: true }; }
  },

  async updateMe(patch: Partial<User>): Promise<Result<User>> {
    try {
      return { data: await request<User>("/users/me", { method: "PATCH", body: JSON.stringify(patch) }), usingDemo: false };
    } catch { return { data: { ...DEMO_ME, ...patch }, usingDemo: true }; }
  },

  async categories(): Promise<Result<string[]>> {
    try { return { data: await request<string[]>("/skills/categories"), usingDemo: false }; }
    catch {
      const { CATEGORIES } = await import("./demo-data");
      return { data: [...CATEGORIES], usingDemo: true };
    }
  },

  async addTeachSkill(name: string, category: string): Promise<Result<boolean>> {
    try {
      await request("/skills/teach", { method: "POST", body: JSON.stringify({ name, category }) });
      return { data: true, usingDemo: false };
    } catch { return { data: true, usingDemo: true }; }
  },

  async addLearnSkill(name: string, category: string): Promise<Result<boolean>> {
    try {
      await request("/skills/learn", { method: "POST", body: JSON.stringify({ name, category }) });
      return { data: true, usingDemo: false };
    } catch { return { data: true, usingDemo: true }; }
  },

  async explore(params: { search?: string; category?: string; mode?: string; sort?: string }): Promise<Result<User[]>> {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v) as [string, string][]
    ).toString();
    try { return { data: await request<User[]>("/users/explore?" + qs), usingDemo: false }; }
    catch {
      let list = [...DEMO_USERS];
      const q = (params.search || "").toLowerCase();
      if (q) list = list.filter((x) =>
        x.name.toLowerCase().includes(q) ||
        x.teach.some((t) => t.name.toLowerCase().includes(q)) ||
        x.learn.some((t) => t.name.toLowerCase().includes(q)));
      if (params.category && params.category !== "All")
        list = list.filter((x) => x.teach.some((t) => t.category === params.category));
      if (params.mode && params.mode !== "all") list = list.filter((x) => x.mode === params.mode);
      if (params.sort === "rating") list.sort((a, b) => b.rating - a.rating);
      if (params.sort === "swaps") list.sort((a, b) => b.swapsCompleted - a.swapsCompleted);
      return { data: list, usingDemo: true };
    }
  },

  async matches(me: User): Promise<Result<MatchResult[]>> {
    try { return { data: await request<MatchResult[]>("/matches"), usingDemo: false }; }
    catch { return { data: rankMatches(me, DEMO_USERS), usingDemo: true }; }
  },

  async createSwap(partnerId: string, youTeach: string, youLearn: string, message: string): Promise<Result<boolean>> {
    try {
      await request("/swaps", { method: "POST", body: JSON.stringify({ partnerId, youTeach, youLearn, message }) });
      return { data: true, usingDemo: false };
    } catch { return { data: true, usingDemo: true }; }
  },

  async swaps(): Promise<Result<Swap[]>> {
    try { return { data: await request<Swap[]>("/swaps"), usingDemo: false }; }
    catch { return { data: DEMO_SWAPS, usingDemo: true }; }
  },

  async updateSwapStatus(id: string, status: string): Promise<Result<boolean>> {
    try {
      await request("/swaps/" + id + "/status", { method: "PATCH", body: JSON.stringify({ status }) });
      return { data: true, usingDemo: false };
    } catch { return { data: true, usingDemo: true }; }
  },

  async conversations(): Promise<Result<Conversation[]>> {
    try { return { data: await request<Conversation[]>("/chat/conversations"), usingDemo: false }; }
    catch { return { data: DEMO_CONVERSATIONS, usingDemo: true }; }
  },

  async messages(conversationId: string): Promise<Result<Message[]>> {
    try {
      return { data: await request<Message[]>("/chat/conversations/" + conversationId + "/messages"), usingDemo: false };
    } catch {
      const c = DEMO_CONVERSATIONS.find((x) => x.id === conversationId);
      return { data: c ? c.messages : [], usingDemo: true };
    }
  },

  async sendMessage(conversationId: string, text: string): Promise<Result<boolean>> {
    try {
      await request("/chat/conversations/" + conversationId + "/messages", {
        method: "POST", body: JSON.stringify({ text })
      });
      return { data: true, usingDemo: false };
    } catch { return { data: true, usingDemo: true }; }
  },

  async notifications(): Promise<Result<AppNotification[]>> {
    try { return { data: await request<AppNotification[]>("/notifications"), usingDemo: false }; }
    catch { return { data: DEMO_NOTIFICATIONS, usingDemo: true }; }
  },

  async markNotificationRead(id: string): Promise<Result<boolean>> {
    try {
      await request("/notifications/" + id + "/read", { method: "PATCH" });
      return { data: true, usingDemo: false };
    } catch { return { data: true, usingDemo: true }; }
  },

  async createReview(swapId: string, rating: number, comment: string): Promise<Result<boolean>> {
    try {
      await request("/reviews", { method: "POST", body: JSON.stringify({ swapId, rating, comment }) });
      return { data: true, usingDemo: false };
    } catch { return { data: true, usingDemo: true }; }
  },

  async adminStats(): Promise<Result<AdminStats>> {
    try { return { data: await request<AdminStats>("/admin/stats"), usingDemo: false }; }
    catch { return { data: DEMO_ADMIN_STATS, usingDemo: true }; }
  }
};
