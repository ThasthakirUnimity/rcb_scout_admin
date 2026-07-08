import { useParams, useNavigate } from "react-router";
import { useState } from "react";
import { useAppSelector } from "../store";
import { Badge } from "../components/ui/Badge";
import { BadgeVariant } from "../types";
import {
  Trophy, ChevronLeft, Globe, Calendar, BarChart3,
  Video, FileText, Activity, Upload, Eye, Pencil,
  RefreshCcw, Search, Filter
} from "lucide-react";

export function TournamentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"matches" | "overview">("matches");
  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState("All");

  const tournament = useAppSelector(s => s.tournaments.list.find(t => t.id === id));
  const allMatches  = useAppSelector(s => s.matches.list);
  const matches = allMatches.filter(m => m.tournamentId === id);

  if (!tournament) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground">
        <Trophy className="w-10 h-10 opacity-30" />
        <p className="text-sm">Tournament not found.</p>
        <button onClick={() => navigate("/tournaments")}
          className="flex items-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Tournaments
        </button>
      </div>
    );
  }

  const fv = (s: string): BadgeVariant =>
    s === "Complete" || s === "Uploaded" ? "success" : s === "Partial" ? "warning" : "danger";

  const filteredMatches = matches.filter(m => {
    const matchesSearch = m.match.toLowerCase().includes(search.toLowerCase()) ||
      m.id.toLowerCase().includes(search.toLowerCase());
    const matchesSource = sourceFilter === "All" || m.source === sourceFilter;
    return matchesSearch && matchesSource;
  });

  const bbbMissing = matches.filter(m => m.bbb === "Missing").length;
  const scMissing  = matches.filter(m => m.scorecard !== "Complete").length;

  return (
    <div className="p-4 sm:p-6 space-y-5">
      {/* Back + breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <button
          onClick={() => navigate("/tournaments")}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Tournaments
        </button>
        <span className="text-muted-foreground/40">/</span>
        <span className="text-foreground font-medium truncate">{tournament.name}</span>
      </div>

      {/* Tournament header card */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-500/10 flex items-center justify-center flex-shrink-0">
            <Trophy className="w-6 h-6 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-lg font-bold text-foreground leading-tight">{tournament.name}</h1>
              <Badge variant={tournament.source === "CricViz" ? "indigo" : "muted"} sm>{tournament.source}</Badge>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground mt-1">
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {tournament.season}</span>
              <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> {tournament.country}</span>
              <span className="flex items-center gap-1"><BarChart3 className="w-3.5 h-3.5" /> {tournament.format}</span>
              <span className="flex items-center gap-1"><Activity className="w-3.5 h-3.5" /> {tournament.matches} matches</span>
              <span className="font-mono">{tournament.id}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Video className="w-3.5 h-3.5" />
              <span>BBB:</span>
              <Badge variant={fv(tournament.bbbStatus)} sm>{tournament.bbbStatus}</Badge>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <FileText className="w-3.5 h-3.5" />
              <span>Scorecards:</span>
              <Badge variant={fv(tournament.scStatus)} sm>{tournament.scStatus}</Badge>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-5 border-t border-border">
          {[
            { label: "Total Matches", value: String(matches.length || tournament.matches), color: "text-foreground" },
            { label: "Missing BBB", value: String(bbbMissing), color: bbbMissing > 0 ? "text-red-600 dark:text-red-400" : "text-emerald-600 dark:text-emerald-400" },
            { label: "Incomplete SC", value: String(scMissing), color: scMissing > 0 ? "text-amber-600 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400" },
            { label: "Format", value: tournament.format, color: "text-foreground" },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className={`text-xl font-bold font-mono ${stat.color}`}>{stat.value}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-muted/40 p-1 rounded-lg w-fit">
        {(["matches", "overview"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors ${
              tab === t ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}>
            {t === "matches" ? `Matches (${matches.length})` : "Overview"}
          </button>
        ))}
      </div>

      {/* Matches tab */}
      {tab === "matches" && (
        <div className="space-y-3">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search matches…"
                className="w-full pl-9 pr-3 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30" />
            </div>
            <div className="flex gap-1">
              {["All", "CricViz", "Manual"].map(f => (
                <button key={f} onClick={() => setSourceFilter(f)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors border ${
                    sourceFilter === f
                      ? "bg-red-600 text-white border-red-600"
                      : "border-border text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}>{f}</button>
              ))}
            </div>
          </div>

          {/* Matches table */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    {["Match", "Date", "Venue", "Source", "BBB", "Scorecard", "Squads", "Status", "Actions"].map(h => (
                      <th key={h} className="text-left px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredMatches.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-4 py-12 text-center text-sm text-muted-foreground">
                        {matches.length === 0 ? "No matches linked to this tournament yet." : "No matches match your search."}
                      </td>
                    </tr>
                  ) : filteredMatches.map(m => (
                    <tr key={m.id} className="hover:bg-accent/30 transition-colors">
                      <td className="px-3 py-3">
                        <div className="font-medium text-foreground text-[13px] whitespace-nowrap">{m.match}</div>
                        <div className="font-mono text-[11px] text-muted-foreground">{m.id}</div>
                      </td>
                      <td className="px-3 py-3 font-mono text-xs text-foreground whitespace-nowrap">{m.date}</td>
                      <td className="px-3 py-3 text-xs text-muted-foreground max-w-[140px] truncate">{m.venue}</td>
                      <td className="px-3 py-3">
                        <Badge variant={m.source === "CricViz" ? "indigo" : "muted"} sm>{m.source}</Badge>
                      </td>
                      <td className="px-3 py-3">
                        {m.bbb === "Missing"
                          ? <button className="flex items-center gap-1 px-2 py-1 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-500/20 rounded text-xs font-semibold hover:bg-red-100 transition-colors">
                              <Upload className="w-3 h-3" /> Upload
                            </button>
                          : <Badge variant={fv(m.bbb)} sm>{m.bbb}</Badge>}
                      </td>
                      <td className="px-3 py-3"><Badge variant={fv(m.scorecard)} sm>{m.scorecard}</Badge></td>
                      <td className="px-3 py-3"><Badge variant={fv(m.squads)} sm>{m.squads}</Badge></td>
                      <td className="px-3 py-3"><Badge variant="success" sm>{m.status}</Badge></td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="View"><Eye className="w-3.5 h-3.5" /></button>
                          <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Edit"><Pencil className="w-3.5 h-3.5" /></button>
                          <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Sync"><RefreshCcw className="w-3.5 h-3.5" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-3 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {filteredMatches.length} of {matches.length} matches
              </span>
              {matches.length === 0 && (
                <span className="text-xs text-muted-foreground italic">
                  Showing from tournament total: {tournament.matches}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Overview tab */}
      {tab === "overview" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4 space-y-3">
            <h4 className="font-semibold text-sm text-foreground">Tournament Details</h4>
            {[
              { label: "Full Name", value: tournament.name },
              { label: "Season", value: tournament.season },
              { label: "Country", value: tournament.country },
              { label: "Format", value: tournament.format },
              { label: "Source", value: tournament.source },
              { label: "Tournament ID", value: tournament.id, mono: true },
            ].map(r => (
              <div key={r.label} className="flex justify-between items-center py-1.5 border-b border-border last:border-b-0">
                <span className="text-xs text-muted-foreground">{r.label}</span>
                <span className={`text-xs font-medium text-foreground ${r.mono ? "font-mono" : ""}`}>{r.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-card border border-border rounded-xl p-4 space-y-3">
            <h4 className="font-semibold text-sm text-foreground">Data Status</h4>
            {[
              { label: "Total Matches", value: String(tournament.matches) },
              { label: "BBB Status", value: tournament.bbbStatus, badge: fv(tournament.bbbStatus) },
              { label: "Scorecard Status", value: tournament.scStatus, badge: fv(tournament.scStatus) },
              { label: "Missing BBB", value: String(bbbMissing) },
              { label: "Incomplete SC", value: String(scMissing) },
            ].map(r => (
              <div key={r.label} className="flex justify-between items-center py-1.5 border-b border-border last:border-b-0">
                <span className="text-xs text-muted-foreground">{r.label}</span>
                {r.badge
                  ? <Badge variant={r.badge} sm>{r.value}</Badge>
                  : <span className="text-xs font-mono font-semibold text-foreground">{r.value}</span>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
