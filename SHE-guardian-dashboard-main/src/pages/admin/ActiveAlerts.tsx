import { useState } from "react";
import { mockAlerts } from "@/data/mockData";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import type { HealthAlert, AlertSeverity } from "@/types";
import { toast } from "sonner";

export default function ActiveAlerts() {
  const [alerts, setAlerts] = useState<HealthAlert[]>(mockAlerts);
  const [filter, setFilter] = useState<AlertSeverity | "all">("all");

  const filtered = filter === "all" ? alerts : alerts.filter((a) => a.severity === filter);

  const handleAssign = (id: string) => {
    setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, status: "assigned", assignedTo: "ASHA-01" } : a));
    toast.success("ASHA worker assigned");
  };

  const handleResolve = (id: string) => {
    setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, status: "resolved" } : a));
    toast.success("Alert marked as resolved");
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-foreground">Active Alerts</h2>
        <p className="text-sm text-muted-foreground">Monitor and respond to health alerts</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(["all", "red", "yellow", "green"] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(f)}
          >
            {f === "all" ? "All" : f.toUpperCase()}
          </Button>
        ))}
      </div>

      {/* Alerts list */}
      <div className="space-y-3">
        {filtered.map((alert) => (
          <div key={alert.id} className="rounded-lg border bg-card p-4 shadow-sm animate-fade-in">
            <div className="flex flex-wrap items-start gap-3">
              <StatusBadge variant={alert.severity} />
              <StatusBadge variant={alert.status} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-card-foreground">{alert.womanId}</span>
                  <span className="text-xs text-muted-foreground">· {alert.location}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{alert.issue}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Reported: {new Date(alert.reportedAt).toLocaleString()}
                  {alert.assignedTo && ` · Assigned to: ${alert.assignedTo}`}
                </p>
              </div>
              {alert.status === "active" && (
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleAssign(alert.id)}>Assign ASHA</Button>
                  <Button size="sm" variant="default" onClick={() => handleResolve(alert.id)}>Mark Resolved</Button>
                </div>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="py-8 text-center text-muted-foreground">No alerts found</p>
        )}
      </div>
    </div>
  );
}
