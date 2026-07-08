export type Page =
  | "dashboard" | "players" | "duplicate-resolver" | "merge-center"
  | "tournaments" | "matches" | "bbb-manager" | "scorecards"
  | "cricviz-sync" | "android-release"
  | "users" | "permissions" | "settings";

export type BadgeVariant = "default" | "success" | "warning" | "danger" | "info" | "muted" | "purple" | "indigo";

export type UserRow = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  lastLogin: string;
  joined: string;
};
