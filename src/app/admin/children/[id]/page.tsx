// app/admin/children/[id]/page.tsx
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { redirect } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ChildRedirectPage({ params }: PageProps) {
  const { id } = await params;
  redirect(`${DashboardRoutes.children}/${id}`);
}
