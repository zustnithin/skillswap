import { Sparkles } from "lucide-react";

export default function MatchBadge({ score }: { score: number }) {
  const label = score >= 85 ? "Excellent match" : score >= 65 ? "Great match" : score >= 45 ? "Good match" : "Possible match";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-1 text-xs font-bold text-white shadow-glow"
      title={label} aria-label={score + "% match, " + label}>
      <Sparkles className="h-3.5 w-3.5" aria-hidden />
      {score}% match
    </span>
  );
}
