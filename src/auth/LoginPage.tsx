import { useState } from "react";
import { Mail, Lock, RefreshCcw, ArrowRight, AlertCircle, Info, Users, Trophy, Link } from "lucide-react";

export function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    setTimeout(() => {
      if (email === "admin@rcb.com" && password === "admin123") {
        onLogin();
      } else {
        setError("Invalid email or password. Use demo credentials below.");
        setLoading(false);
      }
    }, 900);
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left branding panel */}
      <div className="hidden lg:flex flex-col w-[480px] flex-shrink-0 bg-zinc-950 dark:bg-zinc-900 relative overflow-hidden p-10">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex-1 flex flex-col">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/30">
              <span className="text-white font-bold text-base font-mono">R</span>
            </div>
            <div>
              <div className="text-white font-semibold text-base leading-none">RCB Scout</div>
              <div className="text-zinc-500 text-[11px] font-mono mt-0.5">Admin Studio v3.2</div>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <h1 className="text-3xl font-bold text-white leading-tight mb-4">
              One platform.<br />All your cricket<br />data.
            </h1>
            <p className="text-zinc-400 text-sm leading-relaxed mb-10">
              Manage players, matches, tournaments, and releases — purpose-built for the RCB scouting operations team.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Players", value: "24,891", icon: Users, color: "text-blue-400" },
                { label: "Tournaments", value: "1,247", icon: Trophy, color: "text-amber-400" },
                { label: "Linked Players", value: "18,234", icon: Link, color: "text-emerald-400" },
                { label: "Pending Reviews", value: "347", icon: AlertCircle, color: "text-red-400" },
              ].map(stat => (
                <div key={stat.label} className="bg-white/5 rounded-xl p-3 border border-white/5">
                  <stat.icon className={`w-4 h-4 ${stat.color} mb-2`} />
                  <div className="text-white font-semibold font-mono text-lg leading-none">{stat.value}</div>
                  <div className="text-zinc-500 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-zinc-600 text-[11px]">© 2024 Royal Challengers Bengaluru · Confidential</div>
        </div>
      </div>

      {/* Right login form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2.5 mb-10">
            <div className="w-9 h-9 bg-red-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold font-mono">R</span>
            </div>
            <div>
              <div className="font-semibold text-foreground">RCB Scout</div>
              <div className="text-xs text-muted-foreground font-mono">Admin Studio</div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground">Welcome back</h2>
            <p className="text-muted-foreground text-sm mt-1">Sign in to your admin account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@rcb.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-lg">
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                <span className="text-xs text-red-700 dark:text-red-400">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg transition-colors text-sm"
            >
              {loading ? (
                <>
                  <RefreshCcw className="w-4 h-4 animate-spin" />
                  Signing in…
                </>
              ) : (
                <>Sign in <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="mt-6 p-4 bg-card border border-border rounded-xl">
            <div className="flex items-center gap-1.5 mb-2">
              <Info className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Demo credentials</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Email</span>
                <span className="font-mono text-foreground">admin@rcb.com</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Password</span>
                <span className="font-mono text-foreground">admin123</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
