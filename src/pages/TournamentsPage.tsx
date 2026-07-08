import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, Plus, Eye, Pencil, Link, ExternalLink } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { BadgeVariant } from "../types";
import { useAppSelector } from "../store";

export function TournamentsPage() {
  const navigate = useNavigate();
  const tournaments = useAppSelector(s => s.tournaments.list);

  const [search, setSearch] = useState("");
  const [formatFilter, setFormatFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");

  const formats = ["All", "T20", "Test", "ODI", "First-class", "100-ball"];

  const filtered = tournaments.filter(t =>
    (formatFilter === "All" || t.format === formatFilter) &&
    (sourceFilter === "All" || t.source === sourceFilter) &&
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  const bv = (s: string): BadgeVariant => s === "Complete" ? "success" : s === "Partial" ? "warning" : "danger";

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search tournaments…"
              className="w-full pl-9 pr-3 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30" />
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Tournament
          </button>
        </div>

        {/* Filter row */}
        <div className="flex flex-wrap gap-2">
          <div className="flex gap-1 bg-muted/40 p-1 rounded-lg">
            {formats.map(f => (
              <button key={f} onClick={() => setFormatFilter(f)}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${formatFilter === f ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {f}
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
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["Tournament", "Season", "Country", "Format", "Source", "Matches", "BBB Status", "Scorecard", "Actions"].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(t => (
                <tr
                  key={t.id}
                  onClick={() => navigate(`/tournaments/${t.id}`)}
                  className="hover:bg-accent/30 transition-colors cursor-pointer"
                >
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium text-foreground text-[13px] whitespace-nowrap">{t.name}</span>
                      <ExternalLink className="w-3 h-3 text-muted-foreground/40 flex-shrink-0" />
                    </div>
                    <div className="font-mono text-[11px] text-muted-foreground">{t.id}</div>
                  </td>
                  <td className="px-3 py-3 font-mono text-xs text-foreground">{t.season}</td>
                  <td className="px-3 py-3 text-xs text-foreground">{t.country}</td>
                  <td className="px-3 py-3"><Badge variant="indigo" sm>{t.format}</Badge></td>
                  <td className="px-3 py-3"><Badge variant={t.source === "CricViz" ? "indigo" : "muted"} sm>{t.source}</Badge></td>
                  <td className="px-3 py-3 font-mono text-xs text-foreground">{t.matches}</td>
                  <td className="px-3 py-3"><Badge variant={bv(t.bbbStatus)} sm>{t.bbbStatus}</Badge></td>
                  <td className="px-3 py-3"><Badge variant={bv(t.scStatus)} sm>{t.scStatus}</Badge></td>
                  <td className="px-3 py-3" onClick={e => e.stopPropagation()}>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => navigate(`/tournaments/${t.id}`)}
                        className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="View">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Edit">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Link CricViz">
                        <Link className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-sm text-muted-foreground">
                    No tournaments match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{filtered.length} of {tournaments.length} tournaments</span>
          <div className="flex gap-1">
            <span className="text-[11px] text-muted-foreground">Click a row to view tournament details</span>
          </div>
        </div>
      </div>
    </div>
  );
}
