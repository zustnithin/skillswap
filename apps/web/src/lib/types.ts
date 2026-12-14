export type Mode = "online" | "offline" | "hybrid";
export type Level = "Beginner" | "Intermediate" | "Advanced" | "Expert";
export type SwapStatus = "pending" | "accepted" | "scheduled" | "completed" | "declined" | "cancelled";

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: Level;
  years?: number;
  description?: string;
}

export interface User {
  id: string;
  username: string;
  name: string;
  email?: string;
  avatar: string; // initials
  hue: number; // avatar gradient hue
  headline: string;
  bio: string;
  location: string;
  mode: Mode;
  rating: number;
  reviewsCount: number;
  swapsCompleted: number;
  responseTime: string;
  availability: string[];
  languages: string[];
  teach: Skill[];
  learn: Skill[];
  verified: boolean;
  isAdmin?: boolean;
}

export interface MatchResult {
  user: User;
  score: number; // 0-100
  reasons: string[];
  theyTeachYou: string[];
  youTeachThem: string[];
}

export interface Swap {
  id: string;
  partner: User;
  youTeach: string;
  youLearn: string;
  status: SwapStatus;
  message: string;
  scheduledFor?: string;
  mode: Mode;
  createdAt: string;
  direction: "incoming" | "outgoing";
  reviewed?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  partner: User;
  messages: Message[];
  unread: number;
  swapSkill?: string;
}

export interface AppNotification {
  id: string;
  kind: "match" | "swap" | "message" | "review" | "system";
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  href?: string;
}

export interface Review {
  id: string;
  swapId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface AdminStats {
  users: number;
  swaps: number;
  completedSwaps: number;
  skills: number;
  reports: number;
  messages: number;
  weeklyGrowth: number[];
  topCategories: { name: string; count: number }[];
}
