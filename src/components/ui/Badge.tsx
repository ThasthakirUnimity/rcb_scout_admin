import React from "react";
import { BadgeVariant } from "../../types";

export function Badge({ variant = "default", children, sm }: { variant?: BadgeVariant; children: React.ReactNode; sm?: boolean }) {
  const cls: Record<BadgeVariant, string> = {
    default: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
    success: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    warning: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
    danger:  "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400",
    info:    "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
    muted:   "bg-zinc-100 text-zinc-500 dark:bg-zinc-800/60 dark:text-zinc-500",
    purple:  "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400",
    indigo:  "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400",
  };
  return (
    <span className={`inline-flex items-center font-mono font-medium rounded ${sm ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-xs"} ${cls[variant]}`}>
      {children}
    </span>
  );
}
