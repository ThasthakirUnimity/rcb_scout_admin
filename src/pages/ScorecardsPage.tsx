import { useState } from "react";
import { X, Pencil, RefreshCcw, Download, Eye, BarChart3 } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { scorecardsData } from "../data/mockData";
import { BadgeVariant } from "../types";

export function ScorecardsPage() {
  const [previewId, setPreviewId] = useState<string | null>(null);
  const fv = (s: string): BadgeVariant => s === "Complete" ? "success" : s === "Partial" ? "warning" : "danger";

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {previewId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-2xl">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div>
                <h3 className="font-semibold text-foreground">Scorecard Preview</h3>
                <p className="text-xs text-muted-foreground font-mono mt-0.5">{previewId}</p>
              </div>
              <button onClick={() => setPreviewId(null)} className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-background border border-border rounded-xl p-4">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-semibold text-foreground">{scorecardsData.find(s => s.id === previewId)?.match}</h4>
                  <Badge variant="success" sm>Complete</Badge>
                </div>
                {[
                  { innings: "1st Innings", team: "Mumbai Indians", score: "187/5", overs: "20.0" },
                  { innings: "2nd Innings", team: "Chennai Super Kings", score: "175/8", overs: "20.0" },
                ].map(inn => (
                  <div key={inn.innings} className="mb-3 last:mb-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">{inn.innings} — {inn.team}</div>
                    <div className="flex items-center justify-between p-2.5 bg-card border border-border rounded-lg">
                      <span className="font-mono text-sm font-semibold text-foreground">{inn.score}</span>
                      <span className="text-xs text-muted-foreground">{inn.overs} overs</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2 p-5 border-t border-border">
              <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors">
                <Pencil className="w-3.5 h-3.5" /> Edit
              </button>
              <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors">
                <RefreshCcw className="w-3.5 h-3.5" /> Import Again
              </button>
              <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors">
                <Download className="w-3.5 h-3.5" /> Export
              </button>
              <div className="flex-1" />
              <button onClick={() => setPreviewId(null)} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h3 className="font-semibold text-sm text-foreground">Scorecard Manager</h3>
          <div className="flex gap-2">
            <Badge variant="danger" sm>{scorecardsData.filter(s => s.status === "Missing").length} missing</Badge>
            <Badge variant="warning" sm>{scorecardsData.filter(s => s.status === "Partial").length} partial</Badge>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["Match", "Date", "Status", "Version", "Source", "Last Edited", "Actions"].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {scorecardsData.map(s => (
                <tr key={s.id} className="hover:bg-accent/30 transition-colors">
                  <td className="px-3 py-3">
                    <div className="font-medium text-foreground text-[13px]">{s.match}</div>
                    <div className="font-mono text-[11px] text-muted-foreground">{s.id}</div>
                  </td>
                  <td className="px-3 py-3 font-mono text-xs text-foreground">{s.date}</td>
                  <td className="px-3 py-3"><Badge variant={fv(s.status)} sm>{s.status}</Badge></td>
                  <td className="px-3 py-3 font-mono text-xs text-foreground">{s.version}</td>
                  <td className="px-3 py-3"><Badge variant={s.source === "CricViz" ? "indigo" : "muted"} sm>{s.source}</Badge></td>
                  <td className="px-3 py-3 font-mono text-xs text-foreground">{s.lastEdited}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1">
                      {s.status !== "Missing" && (
                        <button onClick={() => setPreviewId(s.id)} className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Preview">
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Edit"><Pencil className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Compare"><BarChart3 className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Import Again"><RefreshCcw className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
