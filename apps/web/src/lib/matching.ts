import type { MatchResult, User } from "./types";

/**
 * Matching engine (mirrors backend logic).
 * Weights: complementary skills 55, availability 15, mode 10,
 * language 8, location 5, rating 7. Total capped at 100.
 */
export function scoreMatch(me: User, other: User): MatchResult {
  const reasons: string[] = [];
  const myTeach = me.teach.map((x) => x.name.toLowerCase());
  const myLearn = me.learn.map((x) => x.name.toLowerCase());
  const theyTeachYou = other.teach.filter((x) => myLearn.includes(x.name.toLowerCase())).map((x) => x.name);
  const youTeachThem = other.learn.filter((x) => myTeach.includes(x.name.toLowerCase())).map((x) => x.name);

  let score = 0;
  if (theyTeachYou.length && youTeachThem.length) {
    score += 55;
    reasons.push("Perfect two-way swap: " + theyTeachYou.join(", ") + " for " + youTeachThem.join(", "));
  } else if (theyTeachYou.length) {
    score += 30;
    reasons.push("Teaches " + theyTeachYou.join(", ") + ", which you want to learn");
  } else if (youTeachThem.length) {
    score += 22;
    reasons.push("Wants to learn " + youTeachThem.join(", ") + " from you");
  }

  const sharedTime = other.availability.filter((a) => me.availability.includes(a));
  if (sharedTime.length) { score += Math.min(15, sharedTime.length * 9); reasons.push("Available " + sharedTime[0].toLowerCase()); }

  if (other.mode === me.mode || other.mode === "hybrid" || me.mode === "hybrid") {
    score += 10; reasons.push("Compatible format (" + other.mode + ")");
  }
  const sharedLang = other.languages.filter((l) => me.languages.includes(l));
  if (sharedLang.length) { score += 8; reasons.push("Shared language: " + sharedLang.join(", ")); }
  if (other.location.split(",").pop()?.trim() === me.location.split(",").pop()?.trim()) {
    score += 5; reasons.push("Same country: " + other.location);
  }
  score += Math.round((other.rating / 5) * 7);
  if (other.rating >= 4.9) reasons.push("Top rated (" + other.rating.toFixed(1) + ") by swap partners");

  return { user: other, score: Math.min(100, score), reasons, theyTeachYou, youTeachThem };
}

export function rankMatches(me: User, users: User[]): MatchResult[] {
  return users
    .filter((x) => x.id !== me.id)
    .map((x) => scoreMatch(me, x))
    .sort((a, b) => b.score - a.score);
}
