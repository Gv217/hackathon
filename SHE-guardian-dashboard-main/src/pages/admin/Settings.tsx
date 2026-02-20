// const Settings = () => {
//   return <div>Settings</div>;
// };

// export default Settings;

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Settings = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <Label>Name</Label>
            <Input defaultValue="Village Admin" />
          </div>

          <div>
            <Label>Email</Label>
            <Input defaultValue="admin@sakhi.com" />
          </div>

          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>

        <CardContent className="flex items-center justify-between">
          <span>Email Alerts</span>
          <Switch defaultChecked />
        </CardContent>
      </Card>

      {/* App Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>App Preferences</CardTitle>
        </CardHeader>

        <CardContent className="flex items-center justify-between">
          <span>Dark Mode</span>
          <Switch />
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;