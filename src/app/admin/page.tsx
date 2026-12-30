import type { Metadata } from "next";
import { AdminStudio } from "@/components/admin/AdminStudio";

export const metadata: Metadata = {
  title: "Admin Studio — KnownLabs",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminStudio />;
}
