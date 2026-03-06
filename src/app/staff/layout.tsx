"use client";
import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
import { StaffDashboardLayout } from "@/modules/staff/component/StaffDashboardLayout.tsx";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <SessionProvider>
          <StaffDashboardLayout>{children}</StaffDashboardLayout>
        </SessionProvider>
      </body>
    </html>
  );
}
