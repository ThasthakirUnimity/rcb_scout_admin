import React from "react";
import { X, LogOut } from "lucide-react";
import { NAV } from "../../constants/nav";
import { Page } from "../../types";

export function Sidebar({ activePage, onNavigate, collapsed, isMobile, onClose, onLogout }: {
  activePage: string; onNavigate: (p: Page) => void;
  collapsed: boolean; isMobile: boolean; onClose: () => void; onLogout: () => void;
}) {
  const isCollapsed = collapsed && !isMobile;
  const sectionLabels: Record<string, string> = { main: "Main", tools: "Tools", admin: "Admin" };
  const sections = ["main", "tools", "admin"];
  const badgeCls: Record<string, string> = {
    red:     "bg-red-500 text-white",
    amber:   "bg-amber-500 text-white",
    default: "bg-zinc-200 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300",
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2.5 px-3 h-14 border-b border-sidebar-border flex-shrink-0">
        <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
          <span className="text-white font-bold text-sm font-mono">R</span>
        </div>
        {!isCollapsed && (
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-sidebar-foreground leading-none">RCB Scout</div>
            <div className="text-[10px] font-mono text-muted-foreground mt-0.5 leading-none">Admin Studio</div>
          </div>
        )}
        {isMobile && (
          <button onClick={onClose} className="ml-auto p-1.5 rounded-md hover:bg-sidebar-accent text-muted-foreground">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
        {sections.map((section, si) => {
          const items = NAV.filter(i => i.section === section);
          return (
            <div key={section}>
              {si > 0 && <div className="my-2 border-t border-sidebar-border" />}
              {!isCollapsed && (
                <div className="px-2 pt-1 pb-1">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/60">
                    {sectionLabels[section]}
                  </span>
                </div>
              )}
              {items.map(item => {
                const active = activePage === item.id;
                const b = (item as any).badge;
                const bv: string = (item as any).bv || "default";
                return (
                  <button
                    key={item.id}
                    onClick={() => { onNavigate(item.id as Page); if (isMobile) onClose(); }}
                    title={isCollapsed ? item.label : undefined}
                    className={`w-full flex items-center gap-2.5 rounded-md text-sm transition-colors duration-100
                      ${isCollapsed ? "justify-center px-2 py-2.5" : "px-2.5 py-2"}
                      ${active
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                      }`}
                  >
                    <item.icon className={`w-4 h-4 flex-shrink-0 ${active ? "opacity-100" : "opacity-60"}`} />
                    {!isCollapsed && (
                      <>
                        <span className="flex-1 text-left font-medium text-[13px]">{item.label}</span>
                        {b && (
                          <span className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-full ${badgeCls[bv] || badgeCls.default}`}>
                            {b}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className="p-2 border-t border-sidebar-border flex-shrink-0">
        {!isCollapsed ? (
          <div className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-sidebar-accent cursor-pointer transition-colors">
            <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-[11px] font-bold">A</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[12px] font-semibold text-sidebar-foreground truncate">Admin User</div>
              <div className="text-[10px] text-muted-foreground truncate">admin@rcb.com</div>
            </div>
            <button onClick={onLogout} title="Sign out" className="p-1 rounded hover:bg-sidebar-border text-muted-foreground transition-colors">
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button onClick={onLogout} title="Sign out" className="w-full flex justify-center p-2 rounded-md hover:bg-sidebar-accent text-muted-foreground transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
