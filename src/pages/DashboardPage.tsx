import {
  Users, Database, RefreshCw, Link, AlertTriangle, AlertCircle,
  Trophy, Video, FileText, XCircle, Smartphone, Package,
  GitMerge, Upload,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { StatCard } from "../components/ui/StatCard";
import { Badge } from "../components/ui/Badge";
import { playerGrowthData, syncStatsData, activityData } from "../data/mockData";

export function DashboardPage() {
  const stats = [
    { title: "Total Players", value: "24,891", sub: "+342 this month", trend: "up" as const, icon: Users, accentColor: "blue" },
    { title: "Manual Players", value: "18,432", sub: "74% of total", icon: Database, accentColor: "indigo" },
    { title: "CricViz Players", value: "6,459", sub: "+127 last sync", trend: "up" as const, icon: RefreshCw, accentColor: "emerald" },
    { title: "Linked Players", value: "15,234", sub: "83% link rate", trend: "up" as const, icon: Link, accentColor: "purple" },
    { title: "Duplicate Players", value: "347", sub: "Needs attention", trend: "down" as const, icon: AlertTriangle, accentColor: "red" },
    { title: "Needs Review", value: "124", sub: "In merge queue", icon: AlertCircle, accentColor: "amber" },
    { title: "Total Tournaments", value: "1,247", sub: "Across all formats", icon: Trophy, accentColor: "amber" },
    { title: "Missing BBB", value: "234", sub: "Upload required", trend: "down" as const, icon: Video, accentColor: "red" },
    { title: "Missing Scorecards", value: "156", sub: "Import required", trend: "down" as const, icon: FileText, accentColor: "red" },
    { title: "Failed Sync Jobs", value: "12", sub: "Last 24 hours", trend: "down" as const, icon: XCircle, accentColor: "red" },
    { title: "Android Version", value: "3.2.1", sub: "Latest release", icon: Smartphone, accentColor: "emerald" },
    { title: "Pending Releases", value: "1", sub: "Draft in staging", icon: Package, accentColor: "amber" },
  ];

  const typeColors: Record<string, string> = {
    merge:   "bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400",
    sync:    "bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400",
    release: "bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    link:    "bg-amber-100 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400",
    upload:  "bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
        {stats.map(s => <StatCard key={s.title} {...s} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-sm text-foreground">Player Growth</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Manual vs CricViz imports</p>
            </div>
            <Badge variant="muted">Jan – Jul</Badge>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={playerGrowthData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="grad-manual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="grad-cricviz" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="manual" name="Manual" stroke="var(--chart-1)" fill="url(#grad-manual)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="cricviz" name="CricViz" stroke="var(--chart-2)" fill="url(#grad-cricviz)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-sm text-foreground">Sync Statistics</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Daily imports and errors</p>
            </div>
            <Badge variant="muted">This week</Badge>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={syncStatsData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="players" name="Players" fill="var(--chart-2)" radius={[3, 3, 0, 0]} />
              <Bar dataKey="errors" name="Errors" fill="var(--chart-1)" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-4">
        <h3 className="font-semibold text-sm text-foreground mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {activityData.map((item) => (
            <div key={item.id} className="flex items-start gap-3">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${typeColors[item.type]}`}>
                {item.type === "merge" && <GitMerge className="w-3.5 h-3.5" />}
                {item.type === "sync"  && <RefreshCw className="w-3.5 h-3.5" />}
                {item.type === "release" && <Package className="w-3.5 h-3.5" />}
                {item.type === "link"  && <Link className="w-3.5 h-3.5" />}
                {item.type === "upload" && <Upload className="w-3.5 h-3.5" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-foreground">{item.action}</span>
                  <span className="text-[11px] text-muted-foreground flex-shrink-0">{item.time}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{item.detail}</p>
                <p className="text-[11px] text-muted-foreground/60 mt-0.5">by {item.user}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
