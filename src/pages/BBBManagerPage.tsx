import { useState } from "react";
import { Upload, Play, RefreshCcw, Trash2 } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { bbbData } from "../data/mockData";
import { BadgeVariant } from "../types";

export function BBBManagerPage() {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragging(false);
    simulateUpload();
  };

  const simulateUpload = () => {
    setUploading(true); setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(p => {
        if (p >= 100) { clearInterval(interval); setUploading(false); return 100; }
        return p + 12;
      });
    }, 200);
  };

  const fv = (s: string): BadgeVariant => s === "Uploaded" ? "success" : "danger";

  return (
    <div className="p-4 sm:p-6 space-y-4">
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${
          dragging ? "border-red-400 bg-red-50 dark:bg-red-500/10" : "border-border hover:border-muted-foreground/40 hover:bg-accent/30"
        }`}
      >
        {uploading ? (
          <div className="space-y-3">
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto">
              <Upload className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <p className="text-sm font-medium text-foreground">Uploading BBB file…</p>
            <div className="w-48 mx-auto">
              <div className="h-2 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-red-600 rounded-full transition-all duration-200" style={{ width: `${uploadProgress}%` }} />
              </div>
              <p className="text-xs text-muted-foreground mt-1 text-right">{uploadProgress}%</p>
            </div>
          </div>
        ) : (
          <>
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
              <Upload className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium text-foreground mb-1">Drop BBB file here</p>
            <p className="text-xs text-muted-foreground mb-3">or click to browse — supports .mp4, .mkv, .zip</p>
            <button onClick={simulateUpload} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm transition-colors">
              Select File
            </button>
          </>
        )}
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h3 className="font-semibold text-sm text-foreground">BBB Library</h3>
          <Badge variant="danger" sm>{bbbData.filter(b => b.status === "Missing").length} missing</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["Match", "Date", "File Size", "Duration", "Status", "Uploaded By", "Actions"].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {bbbData.map(b => (
                <tr key={b.id} className="hover:bg-accent/30 transition-colors">
                  <td className="px-3 py-3">
                    <div className="font-medium text-foreground text-[13px]">{b.match}</div>
                    <div className="font-mono text-[11px] text-muted-foreground">{b.id}</div>
                  </td>
                  <td className="px-3 py-3 font-mono text-xs text-foreground">{b.date}</td>
                  <td className="px-3 py-3 font-mono text-xs text-foreground">{b.size}</td>
                  <td className="px-3 py-3 font-mono text-xs text-foreground">{b.duration}</td>
                  <td className="px-3 py-3"><Badge variant={fv(b.status)} sm>{b.status}</Badge></td>
                  <td className="px-3 py-3 text-xs text-muted-foreground">{b.uploadedBy}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1">
                      {b.status === "Uploaded" ? (
                        <>
                          <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Preview"><Play className="w-3.5 h-3.5" /></button>
                          <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Replace"><RefreshCcw className="w-3.5 h-3.5" /></button>
                          <button className="p-1.5 rounded hover:bg-accent text-red-500 transition-colors" title="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
                        </>
                      ) : (
                        <button onClick={simulateUpload} className="flex items-center gap-1 px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-semibold transition-colors">
                          <Upload className="w-3 h-3" /> Upload
                        </button>
                      )}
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
