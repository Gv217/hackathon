import type { HealthAlert, RegisteredWoman, DeliveryRequest, InventoryItem } from "@/types";

export const mockAlerts: HealthAlert[] = [
  { id: "ALT-001", womanId: "W-1042", severity: "red", location: "Rampur Village", issue: "Severe anemia detected — Hb level 6.2", reportedAt: "2026-02-19T08:30:00", status: "active" },
  { id: "ALT-002", womanId: "W-1087", severity: "red", location: "Keshavpur", issue: "High BP in third trimester — 160/100", reportedAt: "2026-02-19T07:15:00", status: "active" },
  { id: "ALT-003", womanId: "W-1023", severity: "yellow", location: "Sundarpur", issue: "Missed two prenatal checkups", reportedAt: "2026-02-18T14:00:00", status: "assigned", assignedTo: "ASHA-04" },
  { id: "ALT-004", womanId: "W-1056", severity: "yellow", location: "Laxmipur", issue: "Mild malnutrition — BMI 16.8", reportedAt: "2026-02-18T10:45:00", status: "active" },
  { id: "ALT-005", womanId: "W-1091", severity: "red", location: "Ganeshpur", issue: "Post-partum hemorrhage risk — prior history", reportedAt: "2026-02-19T06:00:00", status: "active" },
  { id: "ALT-006", womanId: "W-1034", severity: "green", location: "Rampur Village", issue: "Routine follow-up — all vitals normal", reportedAt: "2026-02-17T09:00:00", status: "resolved" },
];

export const mockWomen: RegisteredWoman[] = [
  { id: "W-1023", name: "Sunita D.", age: 24, riskCategory: "medium", lastReportDate: "2026-02-15", status: "active", village: "Sundarpur" },
  { id: "W-1034", name: "Meena K.", age: 28, riskCategory: "low", lastReportDate: "2026-02-17", status: "active", village: "Rampur Village" },
  { id: "W-1042", name: "Anita R.", age: 22, riskCategory: "high", lastReportDate: "2026-02-19", status: "active", village: "Rampur Village" },
  { id: "W-1056", name: "Pooja S.", age: 30, riskCategory: "medium", lastReportDate: "2026-02-18", status: "active", village: "Laxmipur" },
  { id: "W-1067", name: "Kavita M.", age: 26, riskCategory: "low", lastReportDate: "2026-02-14", status: "active", village: "Keshavpur" },
  { id: "W-1078", name: "Rekha T.", age: 32, riskCategory: "low", lastReportDate: "2026-02-16", status: "inactive", village: "Ganeshpur" },
  { id: "W-1087", name: "Lakshmi P.", age: 27, riskCategory: "high", lastReportDate: "2026-02-19", status: "active", village: "Keshavpur" },
  { id: "W-1091", name: "Geeta V.", age: 29, riskCategory: "high", lastReportDate: "2026-02-19", status: "active", village: "Ganeshpur" },
];

export const mockDeliveries: DeliveryRequest[] = [
  { id: "DEL-001", requestId: "REQ-2041", location: "Rampur Village, Block A", kitType: "Maternal Health Kit", priority: "urgent", contact: "+91-XXXXX-XX042", status: "pending", requestedAt: "2026-02-19T08:35:00" },
  { id: "DEL-002", requestId: "REQ-2042", location: "Keshavpur, Ward 3", kitType: "Iron & Folic Acid Pack", priority: "urgent", contact: "+91-XXXXX-XX087", status: "accepted", assignedTo: "DP-002", requestedAt: "2026-02-19T07:20:00" },
  { id: "DEL-003", requestId: "REQ-2043", location: "Sundarpur, Near PHC", kitType: "Prenatal Vitamin Kit", priority: "normal", contact: "+91-XXXXX-XX023", status: "in_transit", assignedTo: "DP-002", requestedAt: "2026-02-18T14:10:00" },
  { id: "DEL-004", requestId: "REQ-2044", location: "Laxmipur, Main Road", kitType: "Nutrition Supplement Box", priority: "normal", contact: "+91-XXXXX-XX056", status: "pending", requestedAt: "2026-02-18T11:00:00" },
  { id: "DEL-005", requestId: "REQ-2045", location: "Ganeshpur, Sector 2", kitType: "Post-Partum Care Kit", priority: "urgent", contact: "+91-XXXXX-XX091", status: "pending", requestedAt: "2026-02-19T06:10:00" },
  { id: "DEL-006", requestId: "REQ-2040", location: "Rampur Village, Block B", kitType: "Maternal Health Kit", priority: "normal", contact: "+91-XXXXX-XX034", status: "delivered", assignedTo: "DP-002", requestedAt: "2026-02-17T09:15:00", deliveredAt: "2026-02-17T14:30:00" },
];

export const mockInventory: InventoryItem[] = [
  { id: "INV-001", name: "Maternal Health Kit", category: "Maternal", available: 12, total: 50, lowStock: false },
  { id: "INV-002", name: "Iron & Folic Acid Pack", category: "Supplements", available: 3, total: 40, lowStock: true },
  { id: "INV-003", name: "Prenatal Vitamin Kit", category: "Vitamins", available: 25, total: 60, lowStock: false },
  { id: "INV-004", name: "Nutrition Supplement Box", category: "Nutrition", available: 8, total: 30, lowStock: false },
  { id: "INV-005", name: "Post-Partum Care Kit", category: "Post-Partum", available: 2, total: 20, lowStock: true },
  { id: "INV-006", name: "Sanitary Supply Pack", category: "Hygiene", available: 18, total: 45, lowStock: false },
  { id: "INV-007", name: "Baby Care Essentials", category: "Newborn", available: 1, total: 25, lowStock: true },
];

export const MOCK_USERS = [
  { id: "ADM-001", name: "Priya Sharma", email: "admin@sakhi.gov.in", password: "admin123", role: "admin" as const, phone: "+91-98765-43210" },
  { id: "DP-002", name: "Ravi Kumar", email: "delivery@sakhi.gov.in", password: "delivery123", role: "delivery" as const, phone: "+91-98765-43211" },
];
