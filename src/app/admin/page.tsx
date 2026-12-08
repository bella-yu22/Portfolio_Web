import React from "react";
import { readPortfolioData } from "@/lib/storage";
import { AdminClient } from "@/components/admin/AdminClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Studio CMS — Portfolio Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const data = await readPortfolioData();
  return <AdminClient initialData={data} />;
}
