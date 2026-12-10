import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Dashboard Demo",
  description:
    "Simulated Venue Management Dashboard prepared by Sparknexz for the Shankar Mahal pitch.",
};

export default function AdminDemoPage() {
  return <AdminDashboardClient />;
}
