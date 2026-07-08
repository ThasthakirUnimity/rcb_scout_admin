import React from "react";
import { Menu, ChevronRight, ChevronLeft, Bell, Sun, Moon } from "lucide-react";

export function Header({ darkMode, onToggleTheme, onMenuClick, title, subtitle, onCollapse, collapsed }: {
  darkMode: boolean; onToggleTheme: () => void; onMenuClick: () => void;
  title: string; subtitle: string; onCollapse: () => void; collapsed: boolean;
}) {
  return (
    <header className="h-14 flex items-center gap-2 px-4 border-b border-border bg-background/95 backdrop-blur sticky top-0 z-30 flex-shrink-0">
      <button onClick={onMenuClick} className="lg:hidden p-2 rounded-md hover:bg-accent text-muted-foreground transition-colors">
        <Menu className="w-4 h-4" />
      </button>
      <button onClick={onCollapse} className="hidden lg:flex p-2 rounded-md hover:bg-accent text-muted-foreground transition-colors">
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
      <div className="hidden sm:flex flex-col justify-center ml-1">
        <span className="text-sm font-semibold text-foreground leading-none">{title}</span>
        <span className="text-[11px] text-muted-foreground mt-0.5 leading-none">{subtitle}</span>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-1">
        <button className="p-2 rounded-md hover:bg-accent text-muted-foreground transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>
        <button onClick={onToggleTheme} className="p-2 rounded-md hover:bg-accent text-muted-foreground transition-colors">
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center ml-1">
          <span className="text-white text-[11px] font-bold">A</span>
        </div>
      </div>
    </header>
  );
}
