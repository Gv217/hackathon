import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, AlertTriangle, Users, HeartPulse, Truck,
  UserCheck, BarChart3, Settings, Package, CheckCircle2, UserCircle,
  X,
} from "lucide-react";
import sakhiLogo from "@/assets/sakhi-logo.png";
import type { UserRole } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, AlertTriangle, Users, HeartPulse, Truck,
  UserCheck, BarChart3, Settings, Package, CheckCircle2, UserCircle,
};

interface SidebarNavItem {
  title: string;
  url: string;
  icon: string;
}

const adminNav: SidebarNavItem[] = [
  { title: "Dashboard Overview", url: "/admin", icon: "LayoutDashboard" },
  { title: "Active Alerts", url: "/admin/alerts", icon: "AlertTriangle" },
  { title: "Women Registry", url: "/admin/registry", icon: "Users" },
  { title: "Health Requests", url: "/admin/requests", icon: "HeartPulse" },
  { title: "Delivery Status", url: "/admin/deliveries", icon: "Truck" },
  { title: "ASHA Workers", url: "/admin/asha", icon: "UserCheck" },
  { title: "Reports & Analytics", url: "/admin/reports", icon: "BarChart3" },
  { title: "Settings", url: "/admin/settings", icon: "Settings" },
];

const deliveryNav: SidebarNavItem[] = [
  { title: "Dashboard", url: "/delivery", icon: "LayoutDashboard" },
  { title: "Assigned Deliveries", url: "/delivery/assigned", icon: "Package" },
  { title: "Completed Deliveries", url: "/delivery/completed", icon: "CheckCircle2" },
  { title: "Inventory", url: "/delivery/inventory", icon: "Package" },
  { title: "Profile", url: "/delivery/profile", icon: "UserCircle" },
];

interface SidebarProps {
  role: UserRole;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ role, open, onClose }: SidebarProps) {
  const location = useLocation();
  const items = role === "admin" ? adminNav : deliveryNav;

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-40 bg-foreground/30 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-sidebar text-sidebar-foreground transition-transform duration-200 lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-sidebar-border px-4 py-4">
          <img src={sakhiLogo} alt="SAKHI" className="h-9 w-9 rounded-full" />
          <div className="flex-1">
            <h1 className="text-base font-bold text-sidebar-accent-foreground">SAKHI</h1>
            <p className="text-xs text-sidebar-muted">Women's Health Support</p>
          </div>
          <button onClick={onClose} className="lg:hidden text-sidebar-muted hover:text-sidebar-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin">
          <ul className="space-y-1">
            {items.map((item) => {
              const Icon = iconMap[item.icon];
              const isActive = location.pathname === item.url;
              return (
                <li key={item.url}>
                  <NavLink
                    to={item.url}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                    )}
                  >
                    {Icon && <Icon className="h-4 w-4 shrink-0" />}
                    <span>{item.title}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border px-4 py-3">
          <p className="text-xs text-sidebar-muted">
            {role === "admin" ? "Village Admin Panel" : "Delivery Partner Panel"}
          </p>
        </div>
      </aside>
    </>
  );
}

