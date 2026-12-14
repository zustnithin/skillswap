import { Inbox } from "lucide-react";
import Link from "next/link";

export function EmptyState({ title, body, ctaHref, ctaLabel }: {
  title: string; body: string; ctaHref?: string; ctaLabel?: string;
}) {
  return (
    <div className="glass flex flex-col items-center rounded-4xl px-6 py-14 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300">
        <Inbox className="h-7 w-7" aria-hidden />
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm opacity-70">{body}</p>
      {ctaHref && ctaLabel && (
        <Link href={ctaHref} className="grad-btn mt-5 rounded-full px-5 py-2.5 text-sm font-semibold">{ctaLabel}</Link>
      )}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="glass rounded-4xl p-5" aria-hidden>
      <div className="flex items-center gap-3">
        <div className="skeleton h-14 w-14 !rounded-2xl" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-2/3" />
          <div className="skeleton h-3 w-1/2" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-5/6" />
      </div>
      <div className="mt-4 flex gap-2">
        <div className="skeleton h-7 w-20 !rounded-full" />
        <div className="skeleton h-7 w-24 !rounded-full" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading">
      {Array.from({ length: count }).map((_, i) => <CardSkeleton key={i} />)}
    </div>
  );
}
