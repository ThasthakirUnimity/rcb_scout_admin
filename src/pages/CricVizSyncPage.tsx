import { useState } from "react";
import {
  Clock, Zap, Users, Activity, Trophy, AlertTriangle,
  Play, RefreshCcw, Square,
} from "lucide-react";
import { StatCard } from "../components/ui/StatCard";
import { Badge } from "../components/ui/Badge";

export function CricVizSyncPage() {
  const [syncing, setSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);

  const runSync = () => {
    setSyncing(true); setSyncProgress(0);
    const interval = setInterval(() => {
      setSyncProgress(p => {
        if (p >= 100) { clearInterval(interval); setSyncing(false); return 100; }
        return p + 8;
      });
    }, 300);
  };

  return (
    <div className="p-4 sm:p-6 space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "Last Sync", value: "08:00 AM", icon: Clock, color: "zinc" },
          { label: "Duration", value: "4m 32s", icon: Zap, color: "amber" },
          { label: "Players", value: "6,459", icon: Users, color: "blue" },
          { label: "Matches", value: "1,234", icon: Activity, color: "indigo" },
          { label: "Tournaments", value: "89", icon: Trophy, color: "purple" },
          { label: "Errors", value: "12", icon: AlertTriangle, color: "red" },
        ].map(s => <StatCard key={s.label} title={s.label} value={s.value} icon={s.icon} accentColor={s.color} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5 space-y-5">
          <h3 className="font-semibold text-foreground">Sync Control</h3>
          {syncing && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Syncing players…</span>
                <span className="font-mono text-foreground">{syncProgress}%</span>
              </div>
              <div className="h-2 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-red-600 rounded-full transition-all duration-200" style={{ width: `${syncProgress}%` }} />
              </div>
            </div>
          )}
          <div className="flex gap-2 flex-wrap">
            <button onClick={runSync} disabled={syncing}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-semibold rounded-lg text-sm transition-colors">
              {syncing ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              {syncing ? "Syncing…" : "Run Full Sync"}
            </button>
            <button disabled={syncing} className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-accent disabled:opacity-40 transition-colors">
              <RefreshCcw className="w-4 h-4" /> Retry Failed
            </button>
            <button disabled={!syncing} className="flex items-center gap-2 px-4 py-2 border border-red-200 dark:border-red-500/20 rounded-lg text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 disabled:opacity-40 transition-colors">
              <Square className="w-4 h-4" /> Cancel
            </button>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Sync Logs</h4>
            <div className="bg-zinc-950 dark:bg-black rounded-xl p-3 font-mono text-xs space-y-1 max-h-48 overflow-y-auto">
              {[
                { t: "08:00:00", msg: "Starting full sync with CricViz API v2", type: "info" },
                { t: "08:00:01", msg: "Auth token validated", type: "success" },
                { t: "08:01:32", msg: "Imported 6,459 players (327 new, 6,132 updated)", type: "success" },
                { t: "08:02:14", msg: "Imported 1,234 matches", type: "success" },
                { t: "08:03:01", msg: "ERROR: Player CV-88234 — missing nationality field", type: "error" },
                { t: "08:03:01", msg: "ERROR: Player CV-91003 — invalid date of birth", type: "error" },
                { t: "08:04:32", msg: "Sync complete. Duration: 4m 32s. 12 errors logged.", type: "info" },
              ].map((log, i) => (
                <div key={i} className={`flex gap-3 ${log.type === "error" ? "text-red-400" : log.type === "success" ? "text-emerald-400" : "text-zinc-400"}`}>
                  <span className="text-zinc-600 flex-shrink-0">{log.t}</span>
                  <span>{log.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-4">
          <h4 className="font-semibold text-sm text-foreground mb-3">Sync History</h4>
          <div className="space-y-2">
            {[
              { id: "#4821", date: "2024-07-08 08:00", status: "Success", players: "6,459", errors: 12 },
              { id: "#4820", date: "2024-07-07 08:00", status: "Success", players: "6,312", errors: 3 },
              { id: "#4819", date: "2024-07-06 08:00", status: "Failed", players: "—", errors: 47 },
              { id: "#4818", date: "2024-07-05 08:00", status: "Success", players: "6,289", errors: 8 },
            ].map(h => (
              <div key={h.id} className="flex items-center justify-between p-2.5 bg-background border border-border rounded-lg">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-semibold text-foreground">{h.id}</span>
                    <Badge variant={h.status === "Success" ? "success" : "danger"} sm>{h.status}</Badge>
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-0.5 font-mono">{h.date}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-xs text-foreground">{h.players}</div>
                  {h.errors > 0 && <div className="text-[11px] text-red-500">{h.errors} errors</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
