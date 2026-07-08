import { useState } from "react";
import { Link } from "lucide-react";
import { Badge } from "../components/ui/Badge";

export function DuplicateResolverPage() {
  const [idx, setIdx] = useState(0);
  const pairs = [
    { manual: { name: "Yashasvi Jaiswal", id: "M-01456", nat: "IND", role: "Batsman", batting: "Left-hand bat", teams: "RR, India U19", matches: "34" },
      cricviz: { name: "Y Jaiswal", id: "CV-89312", nat: "IND", role: "Batsman", batting: "Left-hand bat", teams: "Rajasthan Royals", matches: "31" },
      score: 96 },
    { manual: { name: "Tilak Varma", id: "M-06234", nat: "IND", role: "All-rounder", batting: "Left-hand bat", teams: "MI, India", matches: "12" },
      cricviz: { name: "Tilak V", id: "CV-91245", nat: "IND", role: "All-rounder", batting: "Left-hand bat", teams: "Mumbai Indians", matches: "11" },
      score: 91 },
  ];
  const pair = pairs[idx % pairs.length];

  const rows = [
    { label: "Name",    m: pair.manual.name,    c: pair.cricviz.name,    diff: pair.manual.name !== pair.cricviz.name },
    { label: "Nat",     m: pair.manual.nat,     c: pair.cricviz.nat,     diff: false },
    { label: "Role",    m: pair.manual.role,    c: pair.cricviz.role,    diff: false },
    { label: "Batting", m: pair.manual.batting, c: pair.cricviz.batting, diff: false },
    { label: "Teams",   m: pair.manual.teams,   c: pair.cricviz.teams,   diff: true },
    { label: "Matches", m: pair.manual.matches, c: pair.cricviz.matches, diff: pair.manual.matches !== pair.cricviz.matches },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground font-mono">{idx + 1} of 347 pending</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setIdx(i => Math.max(0, i - 1))} disabled={idx === 0} className="px-3 py-1.5 border border-border rounded-lg text-xs text-foreground hover:bg-accent disabled:opacity-40 transition-colors">Previous</button>
          <button onClick={() => setIdx(i => i + 1)} className="px-3 py-1.5 border border-border rounded-lg text-xs text-foreground hover:bg-accent transition-colors">Skip</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Badge variant="muted">Manual</Badge>
            <span className="font-mono text-xs text-muted-foreground">{pair.manual.id}</span>
          </div>
          <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-foreground font-bold text-lg mb-2">
            {pair.manual.name[0]}
          </div>
          <h3 className="font-semibold text-foreground">{pair.manual.name}</h3>
          <p className="text-xs text-muted-foreground">{pair.manual.nat} · {pair.manual.role}</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-4 flex flex-col">
          <div className="text-center mb-3">
            <div className="text-3xl font-bold font-mono text-emerald-600 dark:text-emerald-400">{pair.score}%</div>
            <div className="text-xs text-muted-foreground mt-0.5">similarity score</div>
          </div>
          <div className="space-y-2 flex-1">
            {rows.map(r => (
              <div key={r.label} className={`flex items-center justify-between px-2 py-1.5 rounded-lg text-xs ${r.diff ? "bg-amber-50 dark:bg-amber-500/10" : "bg-background"}`}>
                <span className="text-muted-foreground w-14">{r.label}</span>
                <span className={`font-medium ${r.diff ? "text-amber-700 dark:text-amber-400" : "text-foreground"}`}>{r.diff ? "Differs" : "Match"}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <button className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-sm transition-colors flex items-center justify-center gap-1.5">
              <Link className="w-4 h-4" /> Link Player
            </button>
            <button onClick={() => setIdx(i => i + 1)} className="w-full py-1.5 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors">Reject</button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Badge variant="indigo">CricViz</Badge>
            <span className="font-mono text-xs text-muted-foreground">{pair.cricviz.id}</span>
          </div>
          <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-lg mb-2">
            {pair.cricviz.name[0]}
          </div>
          <h3 className="font-semibold text-foreground">{pair.cricviz.name}</h3>
          <p className="text-xs text-muted-foreground">{pair.cricviz.nat} · {pair.cricviz.role}</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="grid grid-cols-3 bg-muted/30 border-b border-border px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          <span>Field</span><span className="text-center">Manual</span><span className="text-center">CricViz</span>
        </div>
        {rows.map(r => (
          <div key={r.label} className={`grid grid-cols-3 px-4 py-2.5 border-b border-border last:border-b-0 text-sm ${r.diff ? "bg-amber-50/50 dark:bg-amber-500/5" : ""}`}>
            <span className="text-muted-foreground text-xs font-medium">{r.label}</span>
            <span className="text-center text-xs font-mono text-foreground">{r.m}</span>
            <span className={`text-center text-xs font-mono ${r.diff ? "text-amber-600 dark:text-amber-400 font-semibold" : "text-foreground"}`}>{r.c}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
