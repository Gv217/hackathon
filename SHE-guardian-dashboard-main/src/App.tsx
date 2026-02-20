import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

import Index from "./pages/Index";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ActiveAlerts from "./pages/admin/ActiveAlerts";
import WomenRegistry from "./pages/admin/WomenRegistry";
import DeliveryStatus from "./pages/admin/DeliveryStatus";
import ComingSoon from "./pages/admin/ComingSoon";

import DeliveryDashboard from "./pages/delivery/DeliveryDashboard";
import AssignedDeliveries from "./pages/delivery/AssignedDeliveries";
import Inventory from "./pages/delivery/Inventory";

import AshaWorkers from "./pages/admin/AshaWorkers";
import ReportsAnalytics from "./pages/admin/ReportsAnalytics";
import Settings from "./pages/admin/Settings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />

            {/* Admin routes */}
            <Route element={<DashboardLayout requiredRole="admin" />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/alerts" element={<ActiveAlerts />} />
              <Route path="/admin/registry" element={<WomenRegistry />} />
              <Route path="/admin/deliveries" element={<DeliveryStatus />} />
              <Route path="/admin/requests" element={<ComingSoon title="Health Requests" />} />
              <Route path="/admin/asha" element={<AshaWorkers />} />
              <Route path="/admin/settings" element={<Settings />} />
              <Route path="/admin/reports" element={<ReportsAnalytics />} />
            </Route>

            {/* Delivery routes */}
            <Route element={<DashboardLayout requiredRole="delivery" />}>
              <Route path="/delivery" element={<DeliveryDashboard />} />
              <Route path="/delivery/assigned" element={<AssignedDeliveries />} />
              <Route path="/delivery/completed" element={<ComingSoon title="Completed Deliveries" />} />
              <Route path="/delivery/inventory" element={<Inventory />} />
              <Route path="/delivery/profile" element={<ComingSoon title="Profile" />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
