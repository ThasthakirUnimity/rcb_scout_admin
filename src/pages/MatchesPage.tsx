import { useState } from "react";
import { Search, Upload, Eye, Pencil } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { BadgeVariant } from "../types";
import { useAppSelector } from "../store";

export function MatchesPage() {
  const matchesData = useAppSelector(s => s.matches.list);
  const [search, setSearch] = useState("");
  const [filterMissing, setFilterMissing] = useState("");
  const [sourceFilter, setSourceFilter] = useState("All");
  const filtered = matchesData.filter(m =>
    (sourceFilter === "All" || m.source === sourceFilter) &&
    m.match.toLowerCase().includes(search.toLowerCase()) &&
    (filterMissing === "" || (filterMissing === "bbb" ? m.bbb === "Missing" : m.scorecard !== "Complete"))
  );

  const fv = (s: string): BadgeVariant => s === "Uploaded" || s === "Complete" ? "success" : s === "Partial" ? "warning" : "danger";

  return (
    <div className="p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search matches…"
            className="w-full pl-9 pr-3 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30" />
        </div>
        <div className="flex gap-1">
          {[["", "All"], ["bbb", "Missing BBB"], ["sc", "Missing SC"]].map(([v, l]) => (
            <button key={v} onClick={() => setFilterMissing(v)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors border ${filterMissing === v ? "bg-red-600 text-white border-red-600" : "border-border text-muted-foreground hover:text-foreground hover:bg-accent"}`}>
              {l}
            </button>
          ))}
        </div>
        <div className="flex gap-1 bg-muted/40 p-1 rounded-lg">
          {["All", "CricViz", "Manual"].map(s => (
            <button key={s} onClick={() => setSourceFilter(s)}
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${sourceFilter === s ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["Match", "Tournament", "Date", "Venue", "Source", "BBB", "Scorecard", "Squads", "Status", "Actions"].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(m => (
                <tr key={m.id} className="hover:bg-accent/30 transition-colors">
                  <td className="px-3 py-3">
                    <div className="font-medium text-foreground text-[13px] whitespace-nowrap">{m.match}</div>
                    <div className="font-mono text-[11px] text-muted-foreground">{m.id}</div>
                  </td>
                  <td className="px-3 py-3 text-xs text-muted-foreground whitespace-nowrap">{m.tournament}</td>
                  <td className="px-3 py-3 font-mono text-xs text-foreground whitespace-nowrap">{m.date}</td>
                  <td className="px-3 py-3 text-xs text-muted-foreground max-w-[120px] truncate">{m.venue}</td>
                  <td className="px-3 py-3"><Badge variant={m.source === "CricViz" ? "indigo" : "muted"} sm>{m.source}</Badge></td>
                  <td className="px-3 py-3">
                    {m.bbb === "Missing"
                      ? <button className="flex items-center gap-1 px-2 py-1 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-500/20 rounded text-xs font-semibold hover:bg-red-100 transition-colors"><Upload className="w-3 h-3" /> Upload</button>
                      : <Badge variant={fv(m.bbb)} sm>{m.bbb}</Badge>}
                  </td>
                  <td className="px-3 py-3"><Badge variant={fv(m.scorecard)} sm>{m.scorecard}</Badge></td>
                  <td className="px-3 py-3"><Badge variant={fv(m.squads)} sm>{m.squads}</Badge></td>
                  <td className="px-3 py-3"><Badge variant="success" sm>{m.status}</Badge></td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors"><Eye className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border">
          <span className="text-xs text-muted-foreground">{filtered.length} of {matchesData.length} matches</span>
        </div>
      </div>
    </div>
  );
}
