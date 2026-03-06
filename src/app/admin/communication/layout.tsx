/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import type React from "react";
import { useRef, useState } from "react";
import { Typography, Box } from "@mui/material";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/modules/shared/component/Button";
import PlusIcon from "@/modules/shared/assets/svgs/plus-icon.svg";
import { candidateOptions } from "@/constants";
import { CreateAnnouncementModal } from "@/modules/admin/component/CreateAnnouncementModal";
import { DashboardRoutes } from "@/routes/dashboard.routes";

interface CommunicationLayoutProps {
  children?: React.ReactNode;
}

export default function CommunicationLayout({ children }: CommunicationLayoutProps) {
  const router = useRouter();

  const [modalOpen, setModalOpen] = useState(false);
  const pathname = usePathname();
  const classroomButtonRef = useRef<HTMLButtonElement>(null);

  const [candidateValue, setCandidateValue] = useState<string | number>(
    candidateOptions?.[0].label,
  );

  const isCreateCurriculum = pathname?.includes("/admin/communication/messaging/create");
  const isCreateAnnouncement = pathname?.includes("/admin/communication/announcement/add");
  const isEditAnnouncement =
    pathname?.includes("/admin/communication/messaging/") && pathname?.includes("/edit");
  const isViewCurriculum =
    pathname?.includes("/admin/communication/messaging/") && !isEditAnnouncement;
  const isMessages = pathname?.includes("/admin/communication/messaging");
  const isAnnouncements = pathname?.includes("/admin/communication/announcement");

  if (isCreateCurriculum || isCreateAnnouncement || isEditAnnouncement || isViewCurriculum) {
    return <>{children}</>;
  }

  return (
    <Box className="h-full p-5 space-y-6">
      {/* Header with dynamic right-side controls */}
      <Box className="flex items-center justify-between">
        <Typography className="!text-2xl !font-semibold">Communication</Typography>

        <Box className="flex items-center gap-2">
          {isMessages && (
            <Button
              className="!rounded-lg"
              startIcon={<PlusIcon />}
              onClick={() => router.push("/admin/communication/messaging/create")}
            >
              New Message
            </Button>
          )}
          {isAnnouncements && (
            <Button
              className="!rounded-lg"
              startIcon={<PlusIcon />}
              onClick={() => router.push(DashboardRoutes.createAnnouncement)}
            >
              Create Announcements
            </Button>
          )}
        </Box>
      </Box>

      {/* Tabs */}
      <Box className="flex items-center gap-2 !border-b !border-border-lighten w-full">
        {[
          { href: "/admin/communication/messaging", label: "Messages" },
          { href: "/admin/communication/announcement", label: "Announcements" },
        ].map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`!text-sm !font-normal pb-2 px-3 ${
                active
                  ? " !font-medium !border-b !border-brandColor-active !text-brandColor-active"
                  : "text-[#475467]"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </Box>

      {children}

      <CreateAnnouncementModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={() => {
          // Handle form submission logic here
          setModalOpen(false);
        }}
        control={null as any} // Replace with actual control from react-hook-form
      />
    </Box>
  );
}
