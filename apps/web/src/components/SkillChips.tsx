import clsx from "clsx";
import type { Skill } from "@/lib/types";

export function SkillChip({ skill, tone = "teach" }: { skill: Skill; tone?: "teach" | "learn" }) {
  return (
    <span className={clsx(
      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
      tone === "teach"
        ? "border-violet-400/40 bg-violet-500/15 text-violet-200"
        : "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
    )}>
      {skill.name}
      <span className="opacity-60">{skill.level}</span>
    </span>
  );
}

export function SkillRow({ label, skills, tone }: { label: string; skills: Skill[]; tone: "teach" | "learn" }) {
  return (
    <div>
      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-widest opacity-60">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {skills.length
          ? skills.map((sk) => <SkillChip key={sk.id} skill={sk} tone={tone} />)
          : <span className="text-xs opacity-60">Not listed yet</span>}
      </div>
    </div>
  );
}

export function Avatar({ initials, hue, size = "md" }: { initials: string; hue: number; size?: "sm" | "md" | "lg" }) {
  const dims = size === "sm" ? "h-10 w-10 text-xs" : size === "lg" ? "h-20 w-20 text-2xl" : "h-14 w-14 text-base";
  return (
    <span aria-hidden className={dims + " flex shrink-0 items-center justify-center rounded-2xl font-bold text-white shadow-glow"}
      style={{ background: "linear-gradient(135deg, hsl(" + hue + " 85% 55%), hsl(" + ((hue + 70) % 360) + " 85% 45%))" }}>
      {initials}
    </span>
  );
}
