import { useState } from "react";
import { mockWomen } from "@/data/mockData";
import { StatusBadge } from "@/components/StatusBadge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function WomenRegistry() {
  const [search, setSearch] = useState("");

  const filtered = mockWomen.filter(
    (w) =>
      w.id.toLowerCase().includes(search.toLowerCase()) ||
      w.name.toLowerCase().includes(search.toLowerCase()) ||
      w.village.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-foreground">Women Registry</h2>
        <p className="text-sm text-muted-foreground">Registered beneficiaries database</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by ID, name, or village…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="overflow-x-auto rounded-lg border bg-card shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50 text-left">
              <th className="px-4 py-3 font-medium text-muted-foreground">ID</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Name</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Age</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Village</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Risk</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Last Report</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filtered.map((w) => (
              <tr key={w.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-medium text-card-foreground">{w.id}</td>
                <td className="px-4 py-3 text-card-foreground">{w.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{w.age}</td>
                <td className="px-4 py-3 text-muted-foreground">{w.village}</td>
                <td className="px-4 py-3"><StatusBadge variant={w.riskCategory} /></td>
                <td className="px-4 py-3 text-muted-foreground">{w.lastReportDate}</td>
                <td className="px-4 py-3"><StatusBadge variant={w.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="py-8 text-center text-muted-foreground">No results found</p>
        )}
      </div>
    </div>
  );
}
