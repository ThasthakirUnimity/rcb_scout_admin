import { lazy, Suspense, useState, useEffect } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { AppShell } from "../components/layout/AppShell";
import { LoginPage } from "../auth/LoginPage";

// ─── Lazy page imports ───────────────────────────────────────────────────────

const DashboardPage        = lazy(() => import("../pages/DashboardPage").then(m => ({ default: m.DashboardPage })));
const PlayersPage          = lazy(() => import("../pages/PlayersPage").then(m => ({ default: m.PlayersPage })));
const DuplicateResolverPage= lazy(() => import("../pages/DuplicateResolverPage").then(m => ({ default: m.DuplicateResolverPage })));
const MergeCenterPage      = lazy(() => import("../pages/MergeCenterPage").then(m => ({ default: m.MergeCenterPage })));
const TournamentsPage      = lazy(() => import("../pages/TournamentsPage").then(m => ({ default: m.TournamentsPage })));
const TournamentDetailPage = lazy(() => import("../pages/TournamentDetailPage").then(m => ({ default: m.TournamentDetailPage })));
const MatchesPage          = lazy(() => import("../pages/MatchesPage").then(m => ({ default: m.MatchesPage })));
const BBBManagerPage       = lazy(() => import("../pages/BBBManagerPage").then(m => ({ default: m.BBBManagerPage })));
const ScorecardsPage       = lazy(() => import("../pages/ScorecardsPage").then(m => ({ default: m.ScorecardsPage })));
const CricVizSyncPage      = lazy(() => import("../pages/CricVizSyncPage").then(m => ({ default: m.CricVizSyncPage })));
const AndroidReleasePage   = lazy(() => import("../pages/AndroidReleasePage").then(m => ({ default: m.AndroidReleasePage })));
const UsersPage            = lazy(() => import("../pages/UsersPage").then(m => ({ default: m.UsersPage })));
const PermissionsPage      = lazy(() => import("../pages/PermissionsPage").then(m => ({ default: m.PermissionsPage })));
const SettingsPage         = lazy(() => import("../pages/SettingsPage").then(m => ({ default: m.SettingsPage })));

// ─── Page loader skeleton ────────────────────────────────────────────────────

function PageSkeleton() {
  return (
    <div className="p-6 space-y-4 animate-pulse">
      <div className="h-5 w-48 bg-muted rounded-lg" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 bg-card border border-border rounded-xl" />
        ))}
      </div>
      <div className="h-64 bg-card border border-border rounded-xl" />
    </div>
  );
}

function Lazy({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageSkeleton />}>{children}</Suspense>;
}

// ─── Auth-gated shell ────────────────────────────────────────────────────────
// The router is recreated when auth state changes so protected routes
// can depend on isLoggedIn from context.

function ProtectedShell() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem("rcb_auth") === "1";
  });
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const handleLogin = () => {
    sessionStorage.setItem("rcb_auth", "1");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("rcb_auth");
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div className={darkMode ? "dark" : ""}>
        <LoginPage onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <AppShell
      onLogout={handleLogout}
      darkMode={darkMode}
      onToggleTheme={() => setDarkMode(d => !d)}
    />
  );
}

// ─── UsersPage wrapper (needs local state for AddUserModal) ──────────────────

import { useState as useStateLazy } from "react";
import { UserRow } from "../types";
import { usersData } from "../data/mockData";
import { AddUserModal } from "../modals/AddUserModal";

function UsersRoute() {
  const [users, setUsers] = useStateLazy<UserRow[]>(usersData);
  const [showModal, setShowModal] = useStateLazy(false);
  return (
    <>
      {showModal && (
        <AddUserModal
          onClose={() => setShowModal(false)}
          onAdd={u => setUsers(p => [u, ...p])}
        />
      )}
      <Lazy>
        <UsersPage users={users} onInvite={() => setShowModal(true)} />
      </Lazy>
    </>
  );
}

// ─── Router ──────────────────────────────────────────────────────────────────

export const router = createBrowserRouter([
  {
    path: "/",
    Component: ProtectedShell,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard",          element: <Lazy><DashboardPage /></Lazy> },
      { path: "players",            element: <Lazy><PlayersPage /></Lazy> },
      { path: "duplicate-resolver", element: <Lazy><DuplicateResolverPage /></Lazy> },
      { path: "merge-center",       element: <Lazy><MergeCenterPage /></Lazy> },
      { path: "tournaments",        element: <Lazy><TournamentsPage /></Lazy> },
      { path: "tournaments/:id",    element: <Lazy><TournamentDetailPage /></Lazy> },
      { path: "matches",            element: <Lazy><MatchesPage /></Lazy> },
      { path: "bbb-manager",        element: <Lazy><BBBManagerPage /></Lazy> },
      { path: "scorecards",         element: <Lazy><ScorecardsPage /></Lazy> },
      { path: "cricviz-sync",       element: <Lazy><CricVizSyncPage /></Lazy> },
      { path: "android-release",    element: <Lazy><AndroidReleasePage /></Lazy> },
      { path: "users",              element: <UsersRoute /> },
      { path: "permissions",        element: <Lazy><PermissionsPage /></Lazy> },
      { path: "settings",           element: <Lazy><SettingsPage /></Lazy> },
      { path: "*",                  element: <Navigate to="/dashboard" replace /> },
    ],
  },
]);
