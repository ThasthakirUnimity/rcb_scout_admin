import { useState } from "react";
import { X, Check, ChevronRight, AlertTriangle, CheckCircle, RefreshCcw } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { mergeQueueData } from "../data/mockData";

export function MergeWizardModal({ pair, onClose, onMerge }: {
  pair: typeof mergeQueueData[0];
  onClose: () => void;
  onMerge: () => void;
}) {
  const [step, setStep] = useState(1);
  const [fieldSources, setFieldSources] = useState<Record<string, "manual" | "cricviz">>({
    name: "manual", nationality: "manual", role: "manual",
  });
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const fields = [
    { key: "name", label: "Player Name", manual: pair.manual.name, cricviz: pair.cricviz.name },
    { key: "nationality", label: "Nationality", manual: pair.manual.nat, cricviz: pair.cricviz.nat },
    { key: "role", label: "Role", manual: pair.manual.role, cricviz: pair.cricviz.role },
  ];

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => { setDone(true); setLoading(false); }, 900);
  };

  if (done) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-sm p-8 text-center">
          <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="font-semibold text-foreground text-lg mb-1">Merge Complete</h3>
          <p className="text-sm text-muted-foreground mb-6">{pair.manual.name} has been successfully merged with {pair.cricviz.name}.</p>
          <button onClick={onMerge} className="w-full px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-sm transition-colors">
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-5 border-b border-border flex-shrink-0">
          <div>
            <h3 className="font-semibold text-foreground">Merge Wizard</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Step {step} of 3</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-0 px-5 pt-4 pb-2 flex-shrink-0">
          {["Compare & Choose", "Preview", "Confirm"].map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`flex items-center gap-1.5 ${i + 1 <= step ? "text-red-600 dark:text-red-400" : "text-muted-foreground"}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                  i + 1 < step ? "bg-red-600 border-red-600 text-white" :
                  i + 1 === step ? "border-red-600 text-red-600 dark:text-red-400 dark:border-red-400 bg-transparent" :
                  "border-border text-muted-foreground"
                }`}>{i + 1 < step ? <Check className="w-3 h-3" /> : i + 1}</div>
                <span className="text-xs font-medium hidden sm:inline">{s}</span>
              </div>
              {i < 2 && <div className={`flex-1 h-px mx-2 ${i + 1 < step ? "bg-red-600" : "bg-border"}`} />}
            </div>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {step === 1 && (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider pb-1">
                <span>Field</span>
                <span className="text-center">Manual ({pair.manual.id})</span>
                <span className="text-center">CricViz ({pair.cricviz.id})</span>
              </div>
              {fields.map(f => (
                <div key={f.key} className="grid grid-cols-3 gap-3 items-center">
                  <span className="text-xs text-muted-foreground font-medium">{f.label}</span>
                  <button
                    onClick={() => setFieldSources(fs => ({ ...fs, [f.key]: "manual" }))}
                    className={`px-3 py-2 rounded-lg text-sm text-center border-2 transition-colors font-mono ${
                      fieldSources[f.key] === "manual"
                        ? "border-red-600 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 font-semibold"
                        : "border-border bg-card text-foreground hover:border-border/60"
                    }`}
                  >
                    {f.manual}
                  </button>
                  <button
                    onClick={() => setFieldSources(fs => ({ ...fs, [f.key]: "cricviz" }))}
                    className={`px-3 py-2 rounded-lg text-sm text-center border-2 transition-colors font-mono ${
                      fieldSources[f.key] === "cricviz"
                        ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 font-semibold"
                        : "border-border bg-card text-foreground hover:border-border/60"
                    }`}
                  >
                    {f.cricviz}
                  </button>
                </div>
              ))}
              <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-lg flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                <span className="text-xs text-amber-700 dark:text-amber-400">Click each field to select your preferred data source. Selected fields are highlighted.</span>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Review the merged player profile before confirming.</p>
              <div className="bg-background border border-border rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-500/10 flex items-center justify-center text-red-600 dark:text-red-400 font-bold text-sm">
                    {(fieldSources.name === "manual" ? pair.manual.name : pair.cricviz.name)[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{fieldSources.name === "manual" ? pair.manual.name : pair.cricviz.name}</div>
                    <div className="flex gap-1.5 mt-1">
                      <Badge variant="success" sm>Merged</Badge>
                      <Badge variant="indigo" sm>{pair.cricviz.id}</Badge>
                    </div>
                  </div>
                </div>
                {fields.map(f => (
                  <div key={f.key} className="flex justify-between items-center py-1.5 border-t border-border">
                    <span className="text-xs text-muted-foreground">{f.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-foreground">{fieldSources[f.key] === "manual" ? f.manual : f.cricviz}</span>
                      <Badge variant={fieldSources[f.key] === "manual" ? "danger" : "indigo"} sm>
                        {fieldSources[f.key] === "manual" ? "Manual" : "CricViz"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-red-700 dark:text-red-400">Confirm Merge</p>
                    <p className="text-xs text-red-600/80 dark:text-red-400/70 mt-1">This action will permanently link {pair.manual.name} ({pair.manual.id}) to {pair.cricviz.name} ({pair.cricviz.id}). This can be undone from Merge History.</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-card border border-border rounded-lg">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-1">Manual Player</p>
                  <p className="font-medium text-sm text-foreground">{pair.manual.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">{pair.manual.id}</p>
                </div>
                <div className="p-3 bg-card border border-border rounded-lg">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-1">CricViz Player</p>
                  <p className="font-medium text-sm text-foreground">{pair.cricviz.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">{pair.cricviz.id}</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
                <span className="text-xs text-muted-foreground">Similarity Score</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pair.score}%` }} />
                  </div>
                  <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">{pair.score}%</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between p-5 border-t border-border flex-shrink-0">
          <button
            onClick={() => step > 1 ? setStep(s => s - 1) : onClose()}
            className="px-4 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors"
          >
            {step === 1 ? "Cancel" : "Back"}
          </button>
          {step < 3 ? (
            <button onClick={() => setStep(s => s + 1)} className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm transition-colors flex items-center gap-1.5">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleConfirm}
              disabled={loading}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold rounded-lg text-sm transition-colors flex items-center gap-1.5"
            >
              {loading ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              {loading ? "Merging…" : "Confirm Merge"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
