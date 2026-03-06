/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/modules/shared/component/Button";
import DownIcon from "@/modules/shared/assets/svgs/downIcon.svg";

const AdmissionLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname() || "";
  const router = useRouter();

  // true for the listing page only (exact tours path)
  const isToursListing = pathname === "/admin/admission/tours";
  const isCreateTourRoute =
    pathname === "/admin/admission/tours/create" ||
    pathname.startsWith("/admin/admission/tours/create/");

  const tabs: Array<{ label: string; path: string }> = [
    { label: "Events", path: "/admin/admission/events" },
    { label: "Tours & Forms", path: "/admin/admission/tours" },
    { label: "Leads & Requests", path: "/admin/admission/leads-requests" },
  ];

  if (isCreateTourRoute) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen">
      <div className="bg-[#EAF6F6] p-6">
        <div className="">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold">Admission</h1>
            {isToursListing && <CreateNewDropdown router={router} />}
          </div>

          <div className="mt-4 border-b border-border-lighten!">
            <div className="flex items-start justify-between">
              <nav className="flex gap-6" aria-label="Admission tabs">
                {tabs.map((tab) => {
                  const isActive = pathname === tab.path || pathname.startsWith(tab.path + "/");
                  return (
                    <Link
                      key={tab.path}
                      href={tab.path}
                      className={`pb-3 text-sm font-medium ${isActive ? "text-teal-700 border-b-2 border-teal-700" : "text-gray-600 hover:text-gray-800"}`}
                    >
                      {tab.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      </div>

      <main className="px-5">
        <div>{children}</div>
      </main>
    </div>
  );
};

// Small dropdown used in the header to show quick create actions
function CreateNewDropdown({ router }: { router: any }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <Button
        aria-expanded={open}
        aria-haspopup="true"
        className="rounded-lg!"
        startIcon={<DownIcon />}
        onClick={() => setOpen((v) => !v)}
      >
        Create New
      </Button>

      {open && (
        <div className="absolute right-0 z-50 mt-3 w-44 bg-white rounded-lg shadow-lg p-2">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 px-2 py-2 rounded"
              onClick={() => {
                setOpen(false);
                router.push("/admin/admission/tours/create");
              }}
            >
              <span className="text-lg">+</span>
              <span>Create Tour</span>
            </button>

            <button
              type="button"
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 px-2 py-2 rounded"
              onClick={() => {
                setOpen(false);
                router.push("/admin/admission/forms/");
              }}
            >
              <span className="text-lg">+</span>
              <span>Create Form</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <AdmissionLayout>{children}</AdmissionLayout>;
}
