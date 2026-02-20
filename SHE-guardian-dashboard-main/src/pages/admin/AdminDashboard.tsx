import { Users, AlertTriangle, ClipboardList, Truck } from "lucide-react";
import { SummaryCard } from "@/components/SummaryCard";
import { StatusBadge } from "@/components/StatusBadge";
import { mockAlerts, mockWomen, mockDeliveries } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const activeAlerts = mockAlerts.filter((a) => a.status === "active");
  const pendingDeliveries = mockDeliveries.filter((d) => d.status === "pending");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">Dashboard Overview</h2>
        <p className="text-sm text-muted-foreground">Monitor village health status at a glance</p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard title="Registered Women" value={mockWomen.length} icon={Users} />
        <SummaryCard title="Active Alerts" value={activeAlerts.length} icon={AlertTriangle} variant="destructive" />
        <SummaryCard title="Pending Requests" value={pendingDeliveries.length} icon={ClipboardList} variant="warning" />
        <SummaryCard title="Deliveries In Progress" value={mockDeliveries.filter((d) => d.status === "in_transit").length} icon={Truck} variant="success" />
      </div>

      {/* Active Alerts */}
      <div className="rounded-lg border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h3 className="font-semibold text-card-foreground">Active Alerts</h3>
          <Button variant="outline" size="sm" onClick={() => navigate("/admin/alerts")}>View All</Button>
        </div>
        <div className="divide-y">
          {activeAlerts.slice(0, 4).map((alert) => (
            <div key={alert.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
              <StatusBadge variant={alert.severity} />
              <span className="font-medium text-card-foreground">{alert.womanId}</span>
              <span className="text-muted-foreground">—</span>
              <span className="flex-1 text-muted-foreground">{alert.issue}</span>
              <span className="text-xs text-muted-foreground">{alert.location}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Deliveries */}
      <div className="rounded-lg border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h3 className="font-semibold text-card-foreground">Recent Delivery Requests</h3>
          <Button variant="outline" size="sm" onClick={() => navigate("/admin/deliveries")}>View All</Button>
        </div>
        <div className="divide-y">
          {mockDeliveries.slice(0, 4).map((del) => (
            <div key={del.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
              <span className="font-medium text-card-foreground">{del.requestId}</span>
              <StatusBadge variant={del.priority} />
              <span className="flex-1 text-muted-foreground">{del.kitType}</span>
              <StatusBadge variant={del.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
