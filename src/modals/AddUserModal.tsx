import { useState } from "react";
import { X, RefreshCcw, Plus, Check } from "lucide-react";
import { UserRow } from "../types";
import { playerOptions } from "../data/mockData";

export function AddUserModal({ onClose, onAdd }: {
  onClose: () => void;
  onAdd: (user: UserRow) => void;
}) {
  const roles = ["Super Admin", "Admin", "Scout Manager", "Scout", "Data Manager", "Operations", "Analyst", "Viewer"];

  const [form, setForm] = useState({
    email: "", mobile: "", role: "Scout", userAccess: "both",
    playerId: "", playerSearch: "",
    firstName: "", lastName: "", displayName: "",
    dob: "", gender: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [playerDropOpen, setPlayerDropOpen] = useState(false);

  const filteredPlayers = playerOptions.filter(p =>
    p.name.toLowerCase().includes(form.playerSearch.toLowerCase()) ||
    p.id.toLowerCase().includes(form.playerSearch.toLowerCase())
  );

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.mobile.trim()) e.mobile = "Mobile number is required";
    else if (!/^\+?[\d\s\-()]{7,15}$/.test(form.mobile)) e.mobile = "Invalid mobile number";
    if (!form.role) e.role = "Role is required";
    if (!form.userAccess) e.userAccess = "User access is required";
    if (form.role === "Player" && !form.playerId) e.playerId = "Player ID is required";
    if (!form.firstName.trim()) e.firstName = "First name is required";
    if (!form.displayName.trim()) e.displayName = "Display name is required";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      onAdd({
        id: Date.now(),
        name: `${form.firstName}${form.lastName ? " " + form.lastName : ""}`,
        email: form.email,
        role: form.role,
        status: "Active",
        lastLogin: "Never",
        joined: new Date().toISOString().split("T")[0],
      });
      setLoading(false);
      onClose();
    }, 700);
  };

  const inputCls = (err?: string) =>
    `w-full px-3 py-2 bg-input-background border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow ${err ? "border-red-400 dark:border-red-500" : "border-border"}`;

  const FieldErr = ({ msg }: { msg?: string }) =>
    msg ? <p className="text-[11px] text-red-500 mt-1">{msg}</p> : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg flex flex-col max-h-[92vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0">
          <div>
            <h3 className="font-semibold text-foreground">Add User</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Create a new RCB Scout account</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-5 space-y-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Account</p>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Email <span className="text-red-500">*</span></label>
                  <input
                    type="email" value={form.email}
                    onChange={e => set("email", e.target.value)}
                    placeholder="arjun@rcb.com"
                    className={inputCls(errors.email)}
                  />
                  <FieldErr msg={errors.email} />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Mobile Number <span className="text-red-500">*</span></label>
                  <input
                    type="tel" value={form.mobile}
                    onChange={e => set("mobile", e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputCls(errors.mobile)}
                  />
                  <FieldErr msg={errors.mobile} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Role <span className="text-red-500">*</span></label>
                    <select value={form.role} onChange={e => set("role", e.target.value)}
                      className={`${inputCls(errors.role)} appearance-none`}>
                      {roles.map(r => <option key={r} value={r}>{r}</option>)}
                      <option value="Player">Player</option>
                    </select>
                    <FieldErr msg={errors.role} />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5">User Access <span className="text-red-500">*</span></label>
                    <div className="flex gap-1 mt-1">
                      {(["men", "women", "both"] as const).map(a => (
                        <button key={a} type="button" onClick={() => set("userAccess", a)}
                          className={`flex-1 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors border ${
                            form.userAccess === a
                              ? "bg-red-600 border-red-600 text-white"
                              : "border-border text-muted-foreground hover:text-foreground hover:bg-accent"
                          }`}>
                          {a}
                        </button>
                      ))}
                    </div>
                    <FieldErr msg={errors.userAccess} />
                  </div>
                </div>

                {form.role === "Player" && (
                  <div className="relative">
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Player ID <span className="text-red-500">*</span></label>
                    <input
                      value={form.playerSearch}
                      onChange={e => { set("playerSearch", e.target.value); set("playerId", ""); setPlayerDropOpen(true); }}
                      onFocus={() => setPlayerDropOpen(true)}
                      placeholder="Search by name or ID…"
                      className={inputCls(errors.playerId)}
                      autoComplete="off"
                    />
                    {form.playerId && (
                      <div className="mt-1 flex items-center gap-2 px-2.5 py-1.5 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 rounded-lg">
                        <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                        <span className="text-xs font-mono text-indigo-700 dark:text-indigo-400 font-semibold">{form.playerId}</span>
                        <span className="text-xs text-muted-foreground">— {playerOptions.find(p => p.id === form.playerId)?.name}</span>
                        <button type="button" onClick={() => { set("playerId", ""); set("playerSearch", ""); }} className="ml-auto text-muted-foreground hover:text-foreground">
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                    {playerDropOpen && !form.playerId && (
                      <div className="absolute z-10 left-0 right-0 mt-1 bg-card border border-border rounded-xl shadow-lg overflow-hidden max-h-40 overflow-y-auto">
                        {filteredPlayers.length === 0 ? (
                          <div className="px-3 py-2.5 text-xs text-muted-foreground">No players found</div>
                        ) : filteredPlayers.slice(0, 8).map(p => (
                          <button key={p.id} type="button"
                            onClick={() => { set("playerId", p.id); set("playerSearch", p.name); setPlayerDropOpen(false); }}
                            className="w-full flex items-center justify-between px-3 py-2 hover:bg-accent transition-colors text-left">
                            <span className="text-sm text-foreground">{p.name}</span>
                            <span className="font-mono text-xs text-muted-foreground">{p.id}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    <FieldErr msg={errors.playerId} />
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-border" />

            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Profile</p>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5">First Name <span className="text-red-500">*</span></label>
                    <input value={form.firstName} onChange={e => set("firstName", e.target.value)}
                      placeholder="Arjun" className={inputCls(errors.firstName)} />
                    <FieldErr msg={errors.firstName} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Last Name</label>
                    <input value={form.lastName} onChange={e => set("lastName", e.target.value)}
                      placeholder="Singh" className={inputCls()} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Display Name <span className="text-red-500">*</span></label>
                  <input value={form.displayName} onChange={e => set("displayName", e.target.value)}
                    placeholder="arjun_singh" className={inputCls(errors.displayName)} />
                  <FieldErr msg={errors.displayName} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Date of Birth</label>
                    <input type="date" value={form.dob} onChange={e => set("dob", e.target.value)}
                      className={inputCls()} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Gender</label>
                    <select value={form.gender} onChange={e => set("gender", e.target.value)}
                      className={`${inputCls()} appearance-none`}>
                      <option value="">— Select —</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                      <option value="prefer_not">Prefer not to say</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 px-5 py-4 border-t border-border flex-shrink-0">
            <button type="button" onClick={onClose}
              className="flex-1 px-4 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-semibold rounded-lg text-sm transition-colors">
              {loading ? <RefreshCcw className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
              {loading ? "Creating…" : "Add User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
