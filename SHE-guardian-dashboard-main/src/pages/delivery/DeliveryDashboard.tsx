import { Package, Truck, CheckCircle2, AlertTriangle } from "lucide-react";
import { SummaryCard } from "@/components/SummaryCard";
import { StatusBadge } from "@/components/StatusBadge";
import { mockDeliveries } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function DeliveryDashboard() {
  const navigate = useNavigate();
  const pending = mockDeliveries.filter((d) => d.status === "pending");
  const inTransit = mockDeliveries.filter((d) => d.status === "in_transit");
  const delivered = mockDeliveries.filter((d) => d.status === "delivered");
  const urgent = mockDeliveries.filter((d) => d.priority === "urgent" && d.status !== "delivered");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">Delivery Dashboard</h2>
        <p className="text-sm text-muted-foreground">Your delivery overview for today</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard title="Pending Deliveries" value={pending.length} icon={Package} variant="warning" />
        <SummaryCard title="In Transit" value={inTransit.length} icon={Truck} />
        <SummaryCard title="Completed Today" value={delivered.length} icon={CheckCircle2} variant="success" />
        <SummaryCard title="Urgent Cases" value={urgent.length} icon={AlertTriangle} variant="destructive" />
      </div>

      {/* Urgent Deliveries */}
      {urgent.length > 0 && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 shadow-sm">
          <div className="border-b border-destructive/20 px-5 py-4">
            <h3 className="font-semibold text-destructive">⚠ Urgent Deliveries</h3>
          </div>
          <div className="divide-y divide-destructive/10">
            {urgent.map((d) => (
              <div key={d.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
                <span className="font-medium text-card-foreground">{d.requestId}</span>
                <span className="flex-1 text-muted-foreground">{d.kitType} — {d.location}</span>
                <StatusBadge variant={d.status} />
                <Button size="sm" onClick={() => navigate("/delivery/assigned")}>View</Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All assigned */}
      <div className="rounded-lg border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h3 className="font-semibold text-card-foreground">Recent Deliveries</h3>
          <Button variant="outline" size="sm" onClick={() => navigate("/delivery/assigned")}>View All</Button>
        </div>
        <div className="divide-y">
          {mockDeliveries.slice(0, 5).map((d) => (
            <div key={d.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
              <span className="font-medium text-card-foreground">{d.requestId}</span>
              <StatusBadge variant={d.priority} />
              <span className="flex-1 text-muted-foreground">{d.kitType}</span>
              <StatusBadge variant={d.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
