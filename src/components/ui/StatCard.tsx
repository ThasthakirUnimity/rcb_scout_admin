import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { ACCENT } from "../../constants/accents";

export function StatCard({ title, value, sub, icon: Icon, trend, accentColor = "zinc" }: {
  title: string; value: string; sub?: string; icon: React.ElementType;
  trend?: "up" | "down"; accentColor?: string;
}) {
  const ac = ACCENT[accentColor] || ACCENT.zinc;
  return (
    <div className="bg-card border border-border rounded-xl p-4 flex flex-col gap-3 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between">
        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider leading-tight">{title}</span>
        <span className={`p-1.5 rounded-lg ${ac.bg} flex-shrink-0`}>
          <Icon className={`w-3.5 h-3.5 ${ac.icon}`} />
        </span>
      </div>
      <div>
        <div className="text-xl font-semibold text-foreground font-mono tracking-tight">{value}</div>
        {sub && (
          <div className="flex items-center gap-1 mt-1">
            {trend === "up"   && <TrendingUp   className="w-3 h-3 text-emerald-500" />}
            {trend === "down" && <TrendingDown className="w-3 h-3 text-red-500" />}
            <span className={`text-[11px] font-medium ${
              trend === "up"   ? "text-emerald-600 dark:text-emerald-400" :
              trend === "down" ? "text-red-600 dark:text-red-400" :
              "text-muted-foreground"
            }`}>{sub}</span>
          </div>
        )}
      </div>
    </div>
  );
}
