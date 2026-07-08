import { Smartphone, Package, Clock, Globe, Download, Copy } from "lucide-react";
import { StatCard } from "../components/ui/StatCard";
import { Badge } from "../components/ui/Badge";

export function AndroidReleasePage() {
  return (
    <div className="p-4 sm:p-6 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard title="Current Version" value="3.2.1" sub="Released Jul 7, 2024" icon={Smartphone} accentColor="emerald" />
        <StatCard title="Version Code" value="214" sub="Build stable" icon={Package} accentColor="indigo" />
        <StatCard title="Pending Releases" value="1" sub="Draft in staging" icon={Clock} accentColor="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 space-y-4">
          <h3 className="font-semibold text-foreground">Upload New Release</h3>
          <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-muted-foreground/40 hover:bg-accent/20 transition-colors cursor-pointer">
            <Package className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground mb-0.5">Drop APK / AAB here</p>
            <p className="text-xs text-muted-foreground">or click to browse</p>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Version Name</label>
              <input defaultValue="3.3.0" className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Release Notes</label>
              <textarea rows={3} defaultValue={"• Improved player search performance\n• Fixed duplicate detection edge cases\n• New CricViz sync dashboard"} className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none font-mono" />
            </div>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm transition-colors flex items-center justify-center gap-1.5">
              <Globe className="w-4 h-4" /> Publish
            </button>
            <button className="px-4 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors">Draft</button>
            <button className="px-4 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors">Archive</button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-4">
          <h4 className="font-semibold text-sm text-foreground mb-3">Release History</h4>
          <div className="space-y-2">
            {[
              { version: "3.2.1", code: "214", date: "Jul 7, 2024", status: "Published", downloads: "47" },
              { version: "3.2.0", code: "213", date: "Jun 20, 2024", status: "Published", downloads: "143" },
              { version: "3.1.5", code: "212", date: "May 14, 2024", status: "Archived", downloads: "89" },
              { version: "3.1.0", code: "210", date: "Apr 02, 2024", status: "Archived", downloads: "201" },
            ].map(r => (
              <div key={r.version} className="flex items-center justify-between p-3 bg-background border border-border rounded-lg hover:bg-accent/30 transition-colors">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-foreground">v{r.version}</span>
                    <Badge variant={r.status === "Published" ? "success" : "muted"} sm>{r.status}</Badge>
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">{r.date} · Build {r.code}</div>
                </div>
                <div className="text-right flex items-center gap-2">
                  <div>
                    <div className="text-xs font-mono text-foreground">{r.downloads}</div>
                    <div className="text-[10px] text-muted-foreground">downloads</div>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors"><Download className="w-3.5 h-3.5" /></button>
                    <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors"><Copy className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
