import React from "react";

const Settings: React.FC = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Settings</h2>
      <p className="mb-2">Manage your account preferences, notification settings, and application configurations here.</p>
      <ul className="list-disc pl-6">
        <li>Change password</li>
        <li>Update profile information</li>
        <li>Notification preferences</li>
        <li>Language & accessibility options</li>
      </ul>
    </div>
  );
};

export default Settings;
