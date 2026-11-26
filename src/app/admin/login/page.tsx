import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { ADMIN_COOKIE, isAdminConfigured } from "@/lib/admin";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const configured = isAdminConfigured();
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  if (token && (configured ? token !== "demo-session" : true)) {
    redirect("/admin");
  }

  return <AdminLoginForm configured={configured} />;
}
