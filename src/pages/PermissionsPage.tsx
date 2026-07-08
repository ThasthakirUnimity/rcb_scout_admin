import { useState } from "react";
import { Check, Save, Info } from "lucide-react";

type PermRow = { module: string; superAdmin: boolean; admin: boolean; scoutMgr: boolean; scout: boolean; analyst: boolean; viewer: boolean };

export function PermissionsPage() {
  const initPerms: PermRow[] = [
    { module: "View Dashboard",       superAdmin: true,  admin: true,  scoutMgr: true,  scout: true,  analyst: true,  viewer: true  },
    { module: "Manage Players",       superAdmin: true,  admin: true,  scoutMgr: true,  scout: false, analyst: false, viewer: false },
    { module: "Merge Players",        superAdmin: true,  admin: true,  scoutMgr: true,  scout: false, analyst: false, viewer: false },
    { module: "View Players",         superAdmin: true,  admin: true,  scoutMgr: true,  scout: true,  analyst: true,  viewer: true  },
    { module: "Manage Tournaments",   superAdmin: true,  admin: true,  scoutMgr: false, scout: false, analyst: false, viewer: false },
    { module: "Upload BBB",           superAdmin: true,  admin: true,  scoutMgr: true,  scout: false, analyst: false, viewer: false },
    { module: "Manage Scorecards",    superAdmin: true,  admin: true,  scoutMgr: true,  scout: false, analyst: true,  viewer: false },
    { module: "Run CricViz Sync",     superAdmin: true,  admin: true,  scoutMgr: false, scout: false, analyst: false, viewer: false },
    { module: "Publish Android App",  superAdmin: true,  admin: false, scoutMgr: false, scout: false, analyst: false, viewer: false },
    { module: "Manage Users",         superAdmin: true,  admin: false, scoutMgr: false, scout: false, analyst: false, viewer: false },
    { module: "Manage Permissions",   superAdmin: true,  admin: false, scoutMgr: false, scout: false, analyst: false, viewer: false },
    { module: "View Reports",         superAdmin: true,  admin: true,  scoutMgr: true,  scout: false, analyst: true,  viewer: false },
  ];

  const [perms, setPerms] = useState(initPerms);
  const [saved, setSaved] = useState(false);

  const toggle = (rowIdx: number, col: keyof Omit<PermRow, "module">) => {
    if (col === "superAdmin") return;
    setPerms(p => p.map((r, i) => i === rowIdx ? { ...r, [col]: !r[col] } : r));
    setSaved(false);
  };

  const ToggleBtn = ({ on, onClick, disabled }: { on: boolean; onClick: () => void; disabled?: boolean }) => (
    <button onClick={onClick} disabled={disabled}
      className={`w-9 h-5 rounded-full transition-colors relative flex-shrink-0 ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"} ${on ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-600"}`}>
      <span className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all"
        style={{ left: on ? "calc(100% - 18px)" : "2px" }} />
    </button>
  );

  const roles = [
    { key: "superAdmin" as const, label: "Super Admin" },
    { key: "admin" as const, label: "Admin" },
    { key: "scoutMgr" as const, label: "Scout Mgr" },
    { key: "scout" as const, label: "Scout" },
    { key: "analyst" as const, label: "Analyst" },
    { key: "viewer" as const, label: "Viewer" },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">Role-based access control matrix</p>
        <button onClick={() => setSaved(true)} className="flex items-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm transition-colors">
          {saved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
          {saved ? "Saved" : "Save Changes"}
        </button>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground min-w-[180px]">Module / Permission</th>
                {roles.map(r => (
                  <th key={r.key} className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground text-center whitespace-nowrap">{r.label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {perms.map((row, i) => (
                <tr key={row.module} className="hover:bg-accent/20 transition-colors">
                  <td className="px-4 py-3 text-[13px] font-medium text-foreground">{row.module}</td>
                  {roles.map(r => (
                    <td key={r.key} className="px-4 py-3 text-center">
                      <div className="flex justify-center">
                        <ToggleBtn on={row[r.key]} onClick={() => toggle(i, r.key)} disabled={r.key === "superAdmin"} />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Info className="w-3.5 h-3.5" />
        <span>Super Admin always has full access and cannot be restricted. Changes take effect immediately after saving.</span>
      </div>
    </div>
  );
}
