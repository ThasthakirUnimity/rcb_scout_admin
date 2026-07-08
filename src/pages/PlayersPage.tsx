import { useState } from "react";
import { Search, Filter, Plus, Eye, Pencil, Link } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { playersData } from "../data/mockData";
import { BadgeVariant } from "../types";

function statusBadge(status: string): BadgeVariant {
  if (status === "Linked") return "success";
  if (status === "Needs Review") return "warning";
  if (status === "Unlinked") return "muted";
  return "muted";
}
function dupBadge(dup: string): BadgeVariant {
  if (dup === "Clean") return "success";
  if (dup === "Possible") return "warning";
  if (dup === "Duplicate") return "danger";
  return "muted";
}
function syncBadge(sync: string): BadgeVariant {
  if (sync === "Synced") return "success";
  if (sync === "Pending") return "warning";
  if (sync === "Failed") return "danger";
  return "muted";
}

export function PlayersPage() {
  const [search, setSearch] = useState("");
  const filtered = playersData.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.id.includes(search) || (p.cvizId || "").includes(search)
  );

  return (
    <div className="p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, manual ID, or CricViz ID…"
            className="w-full pl-9 pr-3 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors">
            <Filter className="w-3.5 h-3.5 text-muted-foreground" /> Filters
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Player
          </button>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["Player", "Manual ID", "CricViz ID", "Role", "Source", "Status", "Duplicate", "Sync", "Actions"].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-accent/30 transition-colors">
                  <td className="px-3 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {p.name[0]}
                      </div>
                      <div>
                        <div className="font-medium text-foreground text-[13px]">{p.name}</div>
                        <div className="text-[11px] text-muted-foreground">{p.nat} · {p.batting}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3"><span className="font-mono text-xs text-foreground">{p.id}</span></td>
                  <td className="px-3 py-3">
                    {p.cvizId
                      ? <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">{p.cvizId}</span>
                      : <span className="text-xs text-muted-foreground">—</span>}
                  </td>
                  <td className="px-3 py-3 text-xs text-foreground whitespace-nowrap">{p.role}</td>
                  <td className="px-3 py-3"><Badge variant={p.source === "CricViz" ? "indigo" : "muted"} sm>{p.source}</Badge></td>
                  <td className="px-3 py-3"><Badge variant={statusBadge(p.status)} sm>{p.status}</Badge></td>
                  <td className="px-3 py-3"><Badge variant={dupBadge(p.dup)} sm>{p.dup}</Badge></td>
                  <td className="px-3 py-3"><Badge variant={syncBadge(p.sync)} sm>{p.sync}</Badge></td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="View"><Eye className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Edit"><Pencil className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Link"><Link className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-border">
          <span className="text-xs text-muted-foreground">{filtered.length} of {playersData.length} players</span>
          <div className="flex gap-1">
            <button className="px-2.5 py-1 border border-border rounded text-xs text-foreground hover:bg-accent transition-colors disabled:opacity-40" disabled>Previous</button>
            <button className="px-2.5 py-1 bg-red-600 text-white rounded text-xs font-semibold">1</button>
            <button className="px-2.5 py-1 border border-border rounded text-xs text-foreground hover:bg-accent transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
