import { useState } from "react";
import { Settings, RefreshCw, Bell, Shield, Check, Save, Eye, CheckCircle } from "lucide-react";

export function SettingsPage() {
  const [tab, setTab] = useState("general");
  const [saved, setSaved] = useState<string | null>(null);

  const [notifSyncErrors, setNotifSyncErrors] = useState(true);
  const [notifDuplicates, setNotifDuplicates] = useState(true);
  const [notifRelease, setNotifRelease] = useState(false);
  const [notifMergeQueue, setNotifMergeQueue] = useState(true);
  const [notifUserJoined, setNotifUserJoined] = useState(false);
  const [notifWeekly, setNotifWeekly] = useState(true);

  const [sec2fa, setSec2fa] = useState(true);
  const [secSso, setSecSso] = useState(false);
  const [secLog, setSecLog] = useState(true);
  const [secIp, setSecIp] = useState(false);

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "cricviz", label: "CricViz API", icon: RefreshCw },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
  ];

  const save = () => { setSaved(tab); setTimeout(() => setSaved(null), 2000); };

  return (
    <div className="p-4 sm:p-6 space-y-4">
      <div className="flex gap-1 bg-muted/40 p-1 rounded-xl w-fit">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${tab === t.id ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            <t.icon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl p-5 space-y-5 max-w-2xl">
        {tab === "general" && (
          <>
            <div>
              <h3 className="font-semibold text-foreground mb-4">General Settings</h3>
              <div className="space-y-4">
                {[
                  { label: "Platform Name", value: "RCB Scout" },
                  { label: "Support Email", value: "ops@rcb.com" },
                  { label: "Timezone", value: "Asia/Kolkata (IST +05:30)" },
                ].map(f => (
                  <div key={f.label}>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">{f.label}</label>
                    <input defaultValue={f.value} className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30" />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Default Language</label>
                  <select className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30">
                    <option>English</option><option>Hindi</option>
                  </select>
                </div>
              </div>
            </div>
          </>
        )}

        {tab === "cricviz" && (
          <>
            <h3 className="font-semibold text-foreground">CricViz API Configuration</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">API Base URL</label>
                <input defaultValue="https://api.cricviz.com/v2" className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">API Key</label>
                <div className="relative">
                  <input type="password" defaultValue="cv_prod_xxxxxxxxxxxxxxxxxxxxxxxx" className="w-full px-3 py-2 pr-10 bg-input-background border border-border rounded-lg text-sm font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30" />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Sync Interval</label>
                  <select className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30">
                    <option>Every 12 hours</option><option>Every 6 hours</option><option>Daily</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Sync Time</label>
                  <input type="time" defaultValue="08:00" className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30" />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm text-emerald-700 dark:text-emerald-400 font-medium">API connection verified</span>
                </div>
                <button className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline">Test again</button>
              </div>
            </div>
          </>
        )}

        {tab === "notifications" && (
          <>
            <h3 className="font-semibold text-foreground">Notification Preferences</h3>
            <div className="space-y-3">
              {([
                { label: "Sync errors", desc: "Alert when CricViz sync encounters errors", on: notifSyncErrors, set: setNotifSyncErrors },
                { label: "New duplicates detected", desc: "Alert when new duplicate players are found", on: notifDuplicates, set: setNotifDuplicates },
                { label: "Android release published", desc: "Alert when a new APK is published", on: notifRelease, set: setNotifRelease },
                { label: "Merge queue milestone", desc: "Alert when merge queue exceeds 500 items", on: notifMergeQueue, set: setNotifMergeQueue },
                { label: "User joined", desc: "Alert when a new user accepts an invitation", on: notifUserJoined, set: setNotifUserJoined },
                { label: "Weekly report", desc: "Weekly summary of platform activity", on: notifWeekly, set: setNotifWeekly },
              ] as const).map((n) => (
                <div key={n.label} className="flex items-start justify-between gap-4 py-2 border-b border-border last:border-b-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{n.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.desc}</p>
                  </div>
                  <button onClick={() => n.set(!n.on)}
                    className={`w-9 h-5 rounded-full transition-colors relative flex-shrink-0 ${n.on ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-600"}`}>
                    <span className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all" style={{ left: n.on ? "calc(100% - 18px)" : "2px" }} />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "security" && (
          <>
            <h3 className="font-semibold text-foreground">Security Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Session Timeout</label>
                <select className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30">
                  <option>8 hours</option><option>4 hours</option><option>1 hour</option><option>30 minutes</option>
                </select>
              </div>
              {([
                { label: "Require 2FA for Admins", on: sec2fa, set: setSec2fa },
                { label: "Allow single sign-on (SSO)", on: secSso, set: setSecSso },
                { label: "Log all user actions", on: secLog, set: setSecLog },
                { label: "IP allowlist enforcement", on: secIp, set: setSecIp },
              ] as const).map((s) => (
                <div key={s.label} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
                  <span className="text-sm font-medium text-foreground">{s.label}</span>
                  <button onClick={() => s.set(!s.on)}
                    className={`w-9 h-5 rounded-full transition-colors relative flex-shrink-0 ${s.on ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-600"}`}>
                    <span className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all" style={{ left: s.on ? "calc(100% - 18px)" : "2px" }} />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="pt-2">
          <button onClick={save} className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm transition-colors">
            {saved === tab ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            {saved === tab ? "Saved!" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
