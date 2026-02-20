import React from "react";

const ReportsAnalytics: React.FC = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Reports & Analytics</h2>
      <p className="mb-2">View and analyze data related to health requests, deliveries, and registry statistics.</p>
      <ul className="list-disc pl-6">
        <li>Download monthly reports</li>
        <li>Visualize delivery trends</li>
        <li>Track registry growth</li>
        <li>Monitor alert statistics</li>
      </ul>
    </div>
  );
};

export default ReportsAnalytics;
