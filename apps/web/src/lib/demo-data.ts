import type { AdminStats, AppNotification, Conversation, Skill, Swap, User } from "./types";

export const CATEGORIES = [
  "Programming", "Design", "Music", "Languages", "Cooking", "Fitness",
  "Photography", "Marketing", "Finance", "Writing", "Dance", "Crafts"
] as const;

let sid = 0;
function s(name: string, category: string, level: Skill["level"], years = 2): Skill {
  sid += 1;
  return { id: "sk" + sid, name, category, level, years };
}

/** 26 canonical skills used across demo users, search and popular lists. */
export const ALL_SKILLS: { name: string; category: string; learners: number }[] = [
  { name: "React", category: "Programming", learners: 2841 },
  { name: "Python", category: "Programming", learners: 3120 },
  { name: "UI Design", category: "Design", learners: 1975 },
  { name: "Guitar", category: "Music", learners: 2210 },
  { name: "Spanish", category: "Languages", learners: 2654 },
  { name: "French", category: "Languages", learners: 1432 },
  { name: "Italian Cooking", category: "Cooking", learners: 1188 },
  { name: "Yoga", category: "Fitness", learners: 1760 },
  { name: "Photography", category: "Photography", learners: 1544 },
  { name: "SEO", category: "Marketing", learners: 987 },
  { name: "Personal Finance", category: "Finance", learners: 1105 },
  { name: "Creative Writing", category: "Writing", learners: 876 },
  { name: "Salsa Dance", category: "Dance", learners: 764 },
  { name: "Pottery", category: "Crafts", learners: 642 },
  { name: "Node.js", category: "Programming", learners: 1690 },
  { name: "Figma", category: "Design", learners: 1320 },
  { name: "Piano", category: "Music", learners: 1495 },
  { name: "Japanese", category: "Languages", learners: 1210 },
  { name: "Baking", category: "Cooking", learners: 903 },
  { name: "Strength Training", category: "Fitness", learners: 1287 },
  { name: "Video Editing", category: "Photography", learners: 1418 },
  { name: "Public Speaking", category: "Marketing", learners: 711 },
  { name: "Investing", category: "Finance", learners: 1044 },
  { name: "Watercolor", category: "Crafts", learners: 588 },
  { name: "Data Science", category: "Programming", learners: 2012 },
  { name: "Brand Identity", category: "Design", learners: 845 }
];

export const DEMO_ME: User = {
  id: "me", username: "you", name: "You (Demo)", email: "demo@skillswap.app",
  avatar: "YO", hue: 262, headline: "Frontend developer learning Spanish",
  bio: "I build delightful web apps and want to finally hold a conversation in Spanish. Patient teacher, structured lessons, lots of practice projects.",
  location: "Bengaluru, India", mode: "hybrid", rating: 4.9, reviewsCount: 23,
  swapsCompleted: 18, responseTime: "~1 hr", availability: ["Weekday evenings", "Saturday mornings"],
  languages: ["English", "Hindi"], verified: true,
  teach: [s("React", "Programming", "Expert", 6), s("Node.js", "Programming", "Advanced", 4)],
  learn: [s("Spanish", "Languages", "Beginner"), s("Guitar", "Music", "Beginner"), s("Photography", "Photography", "Intermediate")]
};

export const DEMO_ADMIN: User = {
  ...DEMO_ME, id: "admin", username: "admin", name: "Admin (Demo)",
  email: "admin@skillswap.app", avatar: "AD", hue: 190, isAdmin: true,
  headline: "SkillSwap administrator"
};

function u(partial: Partial<User> & Pick<User, "id" | "username" | "name" | "teach" | "learn">): User {
  return {
    avatar: partial.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase(),
    hue: 200, headline: "", bio: "", location: "Remote", mode: "online",
    rating: 4.8, reviewsCount: 12, swapsCompleted: 10, responseTime: "~2 hrs",
    availability: ["Weekends"], languages: ["English"], verified: true,
    ...partial
  } as User;
}

export const DEMO_USERS: User[] = [
  u({ id: "u1", username: "sofia", name: "Sofia Ramirez", hue: 320, headline: "Spanish teacher from Madrid, learning React",
    bio: "Native Spanish speaker and certified DELE tutor. I make grammar feel like a game and I am building my first portfolio site.",
    location: "Madrid, Spain", mode: "online", rating: 5.0, reviewsCount: 41, swapsCompleted: 36, responseTime: "~30 min",
    availability: ["Weekday evenings", "Saturday mornings"], languages: ["Spanish", "English"],
    teach: [s("Spanish", "Languages", "Expert", 8)], learn: [s("React", "Programming", "Beginner")] }),
  u({ id: "u2", username: "arjun", name: "Arjun Mehta", hue: 24, headline: "Guitarist of 12 years, curious about Node.js",
    bio: "Session guitarist. Fingerstyle, theory without the boredom, and songs you actually love from week one.",
    location: "Mumbai, India", mode: "hybrid", rating: 4.9, reviewsCount: 33, swapsCompleted: 29,
    availability: ["Saturday mornings", "Sunday afternoons"], languages: ["English", "Hindi"],
    teach: [s("Guitar", "Music", "Expert", 12), s("Piano", "Music", "Intermediate", 4)],
    learn: [s("Node.js", "Programming", "Beginner"), s("React", "Programming", "Intermediate")] }),
  u({ id: "u3", username: "lena", name: "Lena Fischer", hue: 210, headline: "Product designer swapping Figma for Python",
    bio: "Senior product designer. I will teach you systems thinking, auto-layout and how to present design work with confidence.",
    location: "Berlin, Germany", mode: "online", rating: 4.9, reviewsCount: 27, swapsCompleted: 22,
    availability: ["Weekday evenings"], languages: ["German", "English"],
    teach: [s("UI Design", "Design", "Expert", 7), s("Figma", "Design", "Expert", 6)],
    learn: [s("Python", "Programming", "Beginner"), s("Data Science", "Programming", "Beginner")] }),
  u({ id: "u4", username: "kenji", name: "Kenji Tanaka", hue: 160, headline: "Photographer who wants to code his gallery",
    bio: "Street and portrait photographer. Composition, light, and editing workflows that save hours.",
    location: "Kyoto, Japan", mode: "hybrid", rating: 4.8, reviewsCount: 19, swapsCompleted: 15,
    availability: ["Sunday afternoons", "Weekday evenings"], languages: ["Japanese", "English"],
    teach: [s("Photography", "Photography", "Expert", 10), s("Video Editing", "Photography", "Advanced", 5)],
    learn: [s("React", "Programming", "Beginner")] }),
  u({ id: "u5", username: "priya", name: "Priya Nair", hue: 280, headline: "Data scientist, aspiring baker",
    bio: "I turn messy data into decisions. Friendly, example-first Python and ML sessions with real datasets.",
    location: "Bengaluru, India", mode: "hybrid", rating: 5.0, reviewsCount: 38, swapsCompleted: 31,
    availability: ["Saturday mornings", "Weekday evenings"], languages: ["English", "Malayalam", "Hindi"],
    teach: [s("Python", "Programming", "Expert", 7), s("Data Science", "Programming", "Expert", 6)],
    learn: [s("Baking", "Cooking", "Beginner"), s("Watercolor", "Crafts", "Beginner")] }),
  u({ id: "u6", username: "marco", name: "Marco Rossi", hue: 8, headline: "Roman chef, learning SEO for his trattoria",
    bio: "Third-generation chef. Handmade pasta, sauces from scratch, and the stories behind every dish.",
    location: "Rome, Italy", mode: "offline", rating: 4.9, reviewsCount: 44, swapsCompleted: 40,
    availability: ["Sunday afternoons"], languages: ["Italian", "English"],
    teach: [s("Italian Cooking", "Cooking", "Expert", 15), s("Baking", "Cooking", "Advanced", 9)],
    learn: [s("SEO", "Marketing", "Beginner"), s("Photography", "Photography", "Beginner")] }),
  u({ id: "u7", username: "aisha", name: "Aisha Khan", hue: 140, headline: "Yoga instructor swapping for brand design",
    bio: "RYT-500 yoga teacher focused on breath, mobility and sustainable strength for desk workers.",
    location: "Dubai, UAE", mode: "online", rating: 4.9, reviewsCount: 26, swapsCompleted: 24,
    availability: ["Weekday mornings", "Saturday mornings"], languages: ["English", "Urdu"],
    teach: [s("Yoga", "Fitness", "Expert", 9), s("Strength Training", "Fitness", "Advanced", 5)],
    learn: [s("Brand Identity", "Design", "Beginner"), s("UI Design", "Design", "Beginner")] }),
  u({ id: "u8", username: "lucas", name: "Lucas Dubois", hue: 230, headline: "French tutor and salsa dancer",
    bio: "Parisian tutor who believes fluency comes from joy, not flashcards. Also teaches salsa basics.",
    location: "Paris, France", mode: "online", rating: 4.7, reviewsCount: 21, swapsCompleted: 17,
    availability: ["Weekday evenings", "Sunday afternoons"], languages: ["French", "English", "Spanish"],
    teach: [s("French", "Languages", "Expert", 6), s("Salsa Dance", "Dance", "Advanced", 7)],
    learn: [s("Guitar", "Music", "Beginner"), s("Creative Writing", "Writing", "Intermediate")] }),
  u({ id: "u9", username: "emma", name: "Emma Wilson", hue: 340, headline: "SEO strategist learning Spanish",
    bio: "I help small brands get found on Google without spammy tricks. Audits, content systems, analytics.",
    location: "London, UK", mode: "online", rating: 4.8, reviewsCount: 18, swapsCompleted: 14,
    availability: ["Weekday evenings"], languages: ["English"],
    teach: [s("SEO", "Marketing", "Expert", 8), s("Public Speaking", "Marketing", "Advanced", 4)],
    learn: [s("Spanish", "Languages", "Intermediate"), s("Yoga", "Fitness", "Beginner")] }),
  u({ id: "u10", username: "diego", name: "Diego Alvarez", hue: 45, headline: "Finance coach, future photographer",
    bio: "Former banker making investing boring in the best way: index funds, budgets that stick, zero hype.",
    location: "Mexico City, Mexico", mode: "online", rating: 4.9, reviewsCount: 30, swapsCompleted: 26,
    availability: ["Saturday mornings"], languages: ["Spanish", "English"],
    teach: [s("Personal Finance", "Finance", "Expert", 10), s("Investing", "Finance", "Expert", 9)],
    learn: [s("Photography", "Photography", "Beginner"), s("React", "Programming", "Beginner")] }),
  u({ id: "u11", username: "yuki", name: "Yuki Sato", hue: 300, headline: "Japanese teacher, watercolor dreamer",
    bio: "JLPT N1 tutor with a gentle, conversation-first method and beautiful custom study sheets.",
    location: "Osaka, Japan", mode: "online", rating: 5.0, reviewsCount: 35, swapsCompleted: 33,
    availability: ["Weekday evenings", "Saturday mornings"], languages: ["Japanese", "English"],
    teach: [s("Japanese", "Languages", "Expert", 7)],
    learn: [s("Watercolor", "Crafts", "Beginner"), s("Creative Writing", "Writing", "Beginner")] }),
  u({ id: "u12", username: "noah", name: "Noah Brown", hue: 100, headline: "Novelist swapping writing for piano",
    bio: "Published novelist and editor. Story structure, voice, and finishing the draft you keep avoiding.",
    location: "Toronto, Canada", mode: "online", rating: 4.8, reviewsCount: 16, swapsCompleted: 12,
    availability: ["Sunday afternoons"], languages: ["English", "French"],
    teach: [s("Creative Writing", "Writing", "Expert", 11)],
    learn: [s("Piano", "Music", "Beginner"), s("French", "Languages", "Intermediate")] }),
  u({ id: "u13", username: "fatima", name: "Fatima Al-Sayed", hue: 180, headline: "Potter and brand designer",
    bio: "Wheel-throwing, glazing chemistry, and building a visual identity for handmade brands.",
    location: "Cairo, Egypt", mode: "hybrid", rating: 4.9, reviewsCount: 22, swapsCompleted: 20,
    availability: ["Saturday mornings", "Sunday afternoons"], languages: ["Arabic", "English"],
    teach: [s("Pottery", "Crafts", "Expert", 8), s("Brand Identity", "Design", "Advanced", 5)],
    learn: [s("SEO", "Marketing", "Beginner"), s("Video Editing", "Photography", "Beginner")] }),
  u({ id: "u14", username: "ivan", name: "Ivan Petrov", hue: 255, headline: "Pianist learning data science",
    bio: "Classical pianist, patient with adult beginners. Reading music becomes easy with my visual method.",
    location: "Sofia, Bulgaria", mode: "online", rating: 4.8, reviewsCount: 20, swapsCompleted: 16,
    availability: ["Weekday evenings"], languages: ["Bulgarian", "English", "Russian"],
    teach: [s("Piano", "Music", "Expert", 14)],
    learn: [s("Data Science", "Programming", "Beginner"), s("Python", "Programming", "Intermediate")] })
];

export const DEMO_SWAPS: Swap[] = [
  { id: "sw1", partner: DEMO_USERS[0], youTeach: "React", youLearn: "Spanish", status: "scheduled",
    message: "Hola! I would love weekly Spanish conversation in exchange for React project coaching.",
    scheduledFor: "Saturday, 10:00 AM IST", mode: "online", createdAt: "2 days ago", direction: "outgoing" },
  { id: "sw2", partner: DEMO_USERS[1], youTeach: "Node.js", youLearn: "Guitar", status: "pending",
    message: "Your fingerstyle lessons look amazing. I can help you build and deploy your first API.",
    mode: "hybrid", createdAt: "5 hours ago", direction: "incoming" },
  { id: "sw3", partner: DEMO_USERS[3], youTeach: "React", youLearn: "Photography", status: "completed",
    message: "Great swap: portfolio site for portrait photography basics.",
    scheduledFor: "Completed last week", mode: "online", createdAt: "3 weeks ago", direction: "outgoing" },
  { id: "sw4", partner: DEMO_USERS[8], youTeach: "React", youLearn: "SEO", status: "accepted",
    message: "Let us audit your blog together while I learn technical SEO.",
    mode: "online", createdAt: "1 day ago", direction: "incoming" }
];

export const DEMO_CONVERSATIONS: Conversation[] = [
  { id: "c1", partner: DEMO_USERS[0], unread: 2, swapSkill: "Spanish / React",
    messages: [
      { id: "m1", senderId: "u1", text: "Hola! Ready for our first session on Saturday?", createdAt: "10:24 AM" },
      { id: "m2", senderId: "me", text: "Yes! I prepared a small React exercise for you too.", createdAt: "10:31 AM" },
      { id: "m3", senderId: "u1", text: "Perfecto. We will start with introductions and ordering coffee like a local.", createdAt: "10:33 AM" }
    ] },
  { id: "c2", partner: DEMO_USERS[1], unread: 1, swapSkill: "Guitar / Node.js",
    messages: [
      { id: "m4", senderId: "u2", text: "Do you have a guitar at home, or should we start with theory?", createdAt: "Yesterday" }
    ] },
  { id: "c3", partner: DEMO_USERS[4], unread: 0, swapSkill: "Python",
    messages: [
      { id: "m5", senderId: "me", text: "Your pandas session was brilliant, thank you!", createdAt: "Monday" },
      { id: "m6", senderId: "u5", text: "Anytime. Next time we build a tiny dashboard.", createdAt: "Monday" }
    ] }
];

export const DEMO_NOTIFICATIONS: AppNotification[] = [
  { id: "n1", kind: "match", title: "New 98% match", body: "Sofia Ramirez teaches Spanish and wants to learn React.", createdAt: "12 min ago", read: false, href: "/matches" },
  { id: "n2", kind: "swap", title: "Swap request received", body: "Arjun Mehta wants Guitar / Node.js swap.", createdAt: "5 hours ago", read: false, href: "/swaps" },
  { id: "n3", kind: "message", title: "New message", body: "Sofia: Perfecto. We will start with introductions...", createdAt: "Yesterday", read: false, href: "/chat" },
  { id: "n4", kind: "review", title: "Review reminder", body: "Rate your completed Photography swap with Kenji.", createdAt: "2 days ago", read: true, href: "/swaps" },
  { id: "n5", kind: "system", title: "Welcome to SkillSwap", body: "Complete your profile to unlock better matches.", createdAt: "1 week ago", read: true, href: "/profile" }
];

export const DEMO_ADMIN_STATS: AdminStats = {
  users: 12847, swaps: 3921, completedSwaps: 2874, skills: 26, reports: 7, messages: 48210,
  weeklyGrowth: [42, 58, 51, 73, 69, 92, 118],
  topCategories: [
    { name: "Programming", count: 1240 }, { name: "Languages", count: 1085 },
    { name: "Design", count: 842 }, { name: "Music", count: 731 }, { name: "Cooking", count: 514 }
  ]
};

export const FAQS = [
  { q: "How does a skill swap work?", a: "You list what you can teach and what you want to learn. SkillSwap finds people whose teach/learn lists mirror yours, you agree on a schedule, and you take turns teaching each other. No money changes hands." },
  { q: "Is SkillSwap free?", a: "Yes. Swaps are peer-to-peer and free. You invest time and expertise instead of cash." },
  { q: "How are matches scored?", a: "Our matching engine weighs complementary skills most heavily, then availability overlap, mode (online/offline/hybrid), language, location and ratings. Every match shows its reasons." },
  { q: "What if my partner cancels?", a: "You can reschedule in chat, cancel the swap, and instantly get rematched. Repeated no-shows affect ratings and visibility." },
  { q: "Can I swap online or in person?", a: "Both. Filter by online, offline or hybrid, and agree the format in your swap request." },
  { q: "How do reviews work?", a: "After a completed swap both sides rate teaching quality, communication and reliability. Reviews build the trust score shown on profiles." }
];

export const TESTIMONIALS = [
  { name: "Sofia R.", role: "Spanish / React swap", quote: "I went from zero code to deploying my portfolio, and my partner now orders tapas like a madrilena." },
  { name: "Arjun M.", role: "Guitar / Node.js swap", quote: "Teaching guitar forced me to learn properly too. Best trade I have ever made." },
  { name: "Lena F.", role: "Figma / Python swap", quote: "The match score was 96% and it was right. Structured, friendly, zero awkwardness." }
];
