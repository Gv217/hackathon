// const AshaWorkers = () => {
//   return <div>ASHA Workers</div>;
// };

// export default AshaWorkers;
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ashaWorkers = [
  {
    name: "Anita Kumari",
    village: "Rampur",
    phone: "9876543210",
    status: "Active",
  },
  {
    name: "Sunita Devi",
    village: "Lakshmipur",
    phone: "9123456780",
    status: "On Leave",
  },
  {
    name: "Meena Sharma",
    village: "Krishnanagar",
    phone: "9012345678",
    status: "Active",
  },
];

const AshaWorkers = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">ASHA Workers</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ashaWorkers.map((worker, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{worker.name}</CardTitle>
            </CardHeader>

            <CardContent className="space-y-2">
              <p><strong>Village:</strong> {worker.village}</p>
              <p><strong>Phone:</strong> {worker.phone}</p>

              <Badge
                variant={worker.status === "Active" ? "default" : "secondary"}
              >
                {worker.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AshaWorkers;