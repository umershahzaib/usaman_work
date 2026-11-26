import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { isAdminConfigured } from "@/lib/admin";

export const metadata: Metadata = {
  title: "Atelier Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboard demo={!isAdminConfigured()} />;
}
