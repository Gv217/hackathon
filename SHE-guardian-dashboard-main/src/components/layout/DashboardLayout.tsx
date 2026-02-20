import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Sidebar } from "./Sidebar";
import { TopNavbar } from "./TopNavbar";
import type { UserRole } from "@/types";

export function DashboardLayout({ requiredRole }: { requiredRole: UserRole }) {
  const { user, isAuthenticated } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAuthenticated || !user) return <Navigate to="/login" replace />;
  if (user.role !== requiredRole) return <Navigate to={`/${user.role === "admin" ? "admin" : "delivery"}`} replace />;

  return (
<div className="flex min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">      <Sidebar role={requiredRole} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-1 flex-col">
        <TopNavbar onMenuToggle={() => setSidebarOpen((o) => !o)} />
        <main className="flex-1 overflow-auto p-4 md:p-6">
            
          <Outlet />
        </main>
      </div>
     </div>
  );
}

