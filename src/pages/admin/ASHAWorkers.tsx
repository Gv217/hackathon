import React from "react";

const ASHAWorkers: React.FC = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">ASHA Workers</h2>
      <p className="mb-2">Manage and view information about ASHA workers in your area.</p>
      <ul className="list-disc pl-6">
        <li>View ASHA worker profiles</li>
        <li>Assign health requests</li>
        <li>Track ASHA worker performance</li>
        <li>Contact ASHA workers</li>
      </ul>
    </div>
  );
};

export default ASHAWorkers;
