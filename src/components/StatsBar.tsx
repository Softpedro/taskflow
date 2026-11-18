import type { TaskStats } from "@/types";

interface StatsBarProps{
  stats: TaskStats
}

export function StatsBar({ stats }: StatsBarProps) {

  return (
    <div className="my-4 flex flex-warp gap-2 text-sm">
      <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-slate-300">
        Total: {stats.total}
      </span>
      <span className="rounded-full border border-emerald-700 bg-slate-800 px-3 py-1 text-emerald-300">
        Total: {stats.done}
      </span>
      <span className="rounded-full border border-amber-700 bg-slate-800 px-3 py-1 text-amber-300">
        Total: {stats.pending}
      </span>
      <span className="rounded-full border border-rose-700 bg-slate-800 px-3 py-1 text-rose-300">
        Total: {stats.urgent}
      </span>
    </div>
  )
}