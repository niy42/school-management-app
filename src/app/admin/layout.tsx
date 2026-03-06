"use client";
import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
import { DashboardLayout } from "@/layout/Shared";
import { usePathname } from "next/navigation";
export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isTourPreview = pathname?.includes("/admin/admission/tours/create/preview");
  if (isTourPreview) {
    return <SessionProvider>{children}</SessionProvider>;
  }
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <SessionProvider>
          <DashboardLayout>{children}</DashboardLayout>
        </SessionProvider>
      </body>
    </html>
  );
}
