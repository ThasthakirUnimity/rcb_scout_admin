import { useState } from "react";
import { Zap, GitMerge, Eye, XCircle } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { MergeWizardModal } from "../modals/MergeWizardModal";
import { mergeQueueData } from "../data/mockData";

export function MergeCenterPage() {
  const [filter, setFilter] = useState("All");
  const [wizardPair, setWizardPair] = useState<typeof mergeQueueData[0] | null>(null);
  const [queue, setQueue] = useState(mergeQueueData);

  const filters = ["All", "Pending", "Approved", "Rejected"];
  const visible = filter === "All" ? queue : queue.filter(q => q.status === filter);

  const handleMerge = () => {
    if (!wizardPair) return;
    setQueue(q => q.map(item => item.id === wizardPair.id ? { ...item, status: "Approved" } : item));
    setWizardPair(null);
  };

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {wizardPair && <MergeWizardModal pair={wizardPair} onClose={() => setWizardPair(null)} onMerge={handleMerge} />}

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-1 bg-muted/40 p-1 rounded-lg">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${filter === f ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {f} {f !== "All" && <span className="font-mono ml-0.5">({queue.filter(q => q.status === f).length})</span>}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm transition-colors">
          <Zap className="w-3.5 h-3.5" /> Auto-Merge High Confidence
        </button>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["Manual Player", "CricViz Player", "Score", "Status", "Actions"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visible.map(item => (
                <tr key={item.id} className="hover:bg-accent/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-medium text-foreground text-[13px]">{item.manual.name}</div>
                    <div className="font-mono text-[11px] text-muted-foreground">{item.manual.id}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-foreground text-[13px]">{item.cricviz.name}</div>
                    <div className="font-mono text-[11px] text-indigo-500">{item.cricviz.id}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-border rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${item.score >= 90 ? "bg-emerald-500" : item.score >= 80 ? "bg-amber-500" : "bg-red-500"}`}
                          style={{ width: `${item.score}%` }} />
                      </div>
                      <span className="text-xs font-mono font-semibold text-foreground">{item.score}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={item.status === "Approved" ? "success" : item.status === "Rejected" ? "danger" : "warning"} sm>
                      {item.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      {item.status === "Pending" && (
                        <button onClick={() => setWizardPair(item)}
                          className="flex items-center gap-1 px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-semibold transition-colors">
                          <GitMerge className="w-3 h-3" /> Merge
                        </button>
                      )}
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors"><Eye className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors"><XCircle className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-sm text-muted-foreground">No items in this filter.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
