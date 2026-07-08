import { Plus, Pencil, Key, Trash2 } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { BadgeVariant, UserRow } from "../types";

export function UsersPage({ users, onInvite }: { users: UserRow[]; onInvite: () => void }) {
  const roleColors: Record<string, BadgeVariant> = {
    "Super Admin": "danger", "Admin": "warning", "Scout Manager": "purple",
    "Scout": "info", "Data Manager": "indigo", "Operations": "muted",
    "Analyst": "success", "Viewer": "muted",
  };

  return (
    <div className="p-4 sm:p-6 space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-xs text-muted-foreground">{users.length} members</p>
        <button onClick={onInvite} className="flex items-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm transition-colors">
          <Plus className="w-3.5 h-3.5" /> Add User
        </button>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["User", "Role", "Status", "Last Login", "Joined", "Actions"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-accent/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {u.name[0]}
                      </div>
                      <div>
                        <div className="font-medium text-foreground text-[13px]">{u.name}</div>
                        <div className="text-[11px] text-muted-foreground">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><Badge variant={roleColors[u.role] || "muted"} sm>{u.role}</Badge></td>
                  <td className="px-4 py-3"><Badge variant={u.status === "Active" ? "success" : "muted"} sm>{u.status}</Badge></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{u.lastLogin}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{u.joined}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors"><Key className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded hover:bg-accent text-red-500 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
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
