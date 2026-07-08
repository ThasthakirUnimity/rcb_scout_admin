import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import { Page } from "../../types";
import { PAGE_META } from "../../constants/nav";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

// Map URL paths → Page keys
const PATH_TO_PAGE: Record<string, Page> = {
  "/dashboard":          "dashboard",
  "/players":            "players",
  "/duplicate-resolver": "duplicate-resolver",
  "/merge-center":       "merge-center",
  "/tournaments":        "tournaments",
  "/matches":            "matches",
  "/bbb-manager":        "bbb-manager",
  "/scorecards":         "scorecards",
  "/cricviz-sync":       "cricviz-sync",
  "/android-release":    "android-release",
  "/users":              "users",
  "/permissions":        "permissions",
  "/settings":           "settings",
};

const PAGE_TO_PATH: Record<Page, string> = Object.fromEntries(
  Object.entries(PATH_TO_PAGE).map(([k, v]) => [v, k])
) as Record<Page, string>;

export function AppShell({ onLogout, darkMode, onToggleTheme }: {
  onLogout: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Resolve active page from current path (strip sub-paths like /tournaments/:id)
  const basePath = "/" + location.pathname.split("/").filter(Boolean)[0];
  const activePage: Page = PATH_TO_PAGE[basePath] ?? "dashboard";
  const meta = PAGE_META[activePage] ?? { title: "RCB Scout", subtitle: "" };

  const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;

  const handleNavigate = (page: Page) => {
    navigate(PAGE_TO_PATH[page]);
    setMobileOpen(false);
  };

  return (
    <div className="h-screen flex overflow-hidden bg-background text-foreground">
      {/* Sidebar */}
      <aside className={`fixed lg:relative inset-y-0 left-0 z-50 flex-shrink-0 transition-all duration-200 ease-in-out bg-sidebar border-r border-sidebar-border
        ${sidebarCollapsed ? "lg:w-[64px]" : "lg:w-60"}
        ${mobileOpen ? "translate-x-0 w-60" : "-translate-x-full"} lg:translate-x-0`}>
        <Sidebar
          activePage={activePage}
          onNavigate={handleNavigate}
          collapsed={sidebarCollapsed}
          isMobile={isMobile}
          onClose={() => setMobileOpen(false)}
          onLogout={onLogout}
        />
      </aside>

      {/* Mobile scrim */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
          onMenuClick={() => setMobileOpen(o => !o)}
          title={meta.title}
          subtitle={meta.subtitle}
          onCollapse={() => setSidebarCollapsed(c => !c)}
          collapsed={sidebarCollapsed}
        />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
