import {
  LayoutDashboard, Users, GitMerge, Layers, Trophy, Activity,
  Video, FileText, RefreshCw, Smartphone,
  UserCheck, Shield, Settings,
} from "lucide-react";
import { Page } from "../types";

export const NAV = [
  { id: "dashboard",          label: "Dashboard",          icon: LayoutDashboard, section: "main" },
  { id: "players",            label: "Players",            icon: Users,           section: "main", badge: "24.9k", bv: "default" },
  { id: "duplicate-resolver", label: "Duplicate Resolver", icon: GitMerge,        section: "main", badge: "347",   bv: "red" },
  { id: "merge-center",       label: "Merge Center",       icon: Layers,          section: "main", badge: "124",   bv: "amber" },
  { id: "tournaments",        label: "Tournaments",        icon: Trophy,          section: "main" },
  { id: "matches",            label: "Matches",            icon: Activity,        section: "main", badge: "89",    bv: "default" },
  { id: "bbb-manager",        label: "BBB Manager",        icon: Video,           section: "main", badge: "234",   bv: "red" },
  { id: "scorecards",         label: "Scorecards",         icon: FileText,        section: "main", badge: "156",   bv: "red" },
  { id: "cricviz-sync",       label: "CricViz Sync",       icon: RefreshCw,       section: "main" },
  { id: "android-release",    label: "Android Release",    icon: Smartphone,      section: "tools" },
  { id: "users",              label: "Users",              icon: UserCheck,       section: "admin" },
  { id: "permissions",        label: "Permissions",        icon: Shield,          section: "admin" },
  { id: "settings",           label: "Settings",           icon: Settings,        section: "admin" },
] as const;

export const PAGE_META: Record<Page, { title: string; subtitle: string }> = {
  "dashboard":          { title: "Dashboard",          subtitle: "Platform overview" },
  "players":            { title: "Players",            subtitle: "24,891 players in database" },
  "duplicate-resolver": { title: "Duplicate Resolver", subtitle: "347 pending reviews" },
  "merge-center":       { title: "Merge Center",       subtitle: "124 items in queue" },
  "tournaments":        { title: "Tournaments",        subtitle: "1,247 tournaments" },
  "matches":            { title: "Matches",            subtitle: "89 matches this season" },
  "bbb-manager":        { title: "BBB Manager",        subtitle: "234 missing uploads" },
  "scorecards":         { title: "Scorecards",         subtitle: "156 missing scorecards" },
  "cricviz-sync":       { title: "CricViz Sync",       subtitle: "Last synced today at 08:00 AM" },
  "android-release":    { title: "Android Release",    subtitle: "Current v3.2.1 (build 214)" },
  "users":              { title: "Users",              subtitle: "8 team members" },
  "permissions":        { title: "Permissions",        subtitle: "Role-based access control" },
  "settings":           { title: "Settings",           subtitle: "Platform configuration" },
};
