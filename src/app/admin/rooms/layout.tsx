"use client";
import React from "react";
import { Typography, Box } from "@mui/material";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/modules/shared/component/Button";
import PlusIcon from "@/modules/shared/assets/svgs/plus-icon.svg";
import CaretDown from "@/modules/shared/assets/svgs/caretDown.svg";
import { CWPopover } from "@/modules/shared/component/Popover";
import { ACTIVITIES_OPTIONS, CLASSROOM_OPTIONS } from "@/constants";

interface RoomLayoutProps {
  children?: React.ReactNode;
}

export default function RoomLayout({ children }: RoomLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  const isAddClass = pathname?.includes("/admin/rooms/classes/add");
  const isEditClass = pathname?.includes("/admin/rooms/classes/") && pathname?.includes("/edit");
  const isViewClass = pathname?.includes("/admin/rooms/classes/") && !isEditClass;
  const isActivities = pathname?.includes("/admin/rooms/activities");
  const isClasses = pathname?.includes("/admin/rooms/classes") && !isAddClass;

  if (isAddClass || isEditClass || isViewClass) {
    // Render page without the Rooms layout (no header/tabs)
    return <>{children}</>;
  }

  const handleFilterChange = (name: string) => {};

  return (
    <Box className="h-full p-5 space-y-6">
      {/* Header with dynamic right-side controls */}
      <Box className="flex items-center justify-between">
        <Typography className="text-2xl! !font-semibold! text-primary-gray">Classroom</Typography>

        {isClasses ? (
          <Button
            className="rounded-lg!"
            startIcon={<PlusIcon />}
            onClick={() => router.push("/admin/rooms/classes/add")}
          >
            Add Classroom
          </Button>
        ) : isActivities ? (
          <Box className="flex items-center gap-2">
            <CWPopover
              actionComponent={
                <>
                  All Classroom
                  <CaretDown className="ml-2" />
                </>
              }
              buttonProps={{
                isRounded: false,
                variant: "outlined",
                className:
                  "!w-full !rounded-lg !border !border-[#D0D5DD] !text-[#022F2F] !bg-transparent text-sm !text-nowrap !min-w-fit",
              }}
            >
              <Box paddingY={1}>
                <Box className="flex flex-col gap-y-2 2xl:gap-y-3 !p-4">
                  {CLASSROOM_OPTIONS.map(
                    ({ name }: { name: string; isActive: boolean }, index: number) => (
                      <button
                        className="!text-sm 2xl:!text-base p-1 flex flex-row gap-2 items-center cursor-pointer"
                        key={index}
                        onClick={() => handleFilterChange(name)}
                      >
                        {name}
                      </button>
                    ),
                  )}
                </Box>
              </Box>
            </CWPopover>
            <CWPopover
              actionComponent={
                <>
                  Weekly <CaretDown className="ml-2" />
                </>
              }
              buttonProps={{
                isRounded: false,
                variant: "outlined",
                className:
                  "!rounded-lg !border !border-[#D0D5DD] !text-[#022F2F] !bg-transparent text-sm w-full",
              }}
            >
              <Box paddingY={1} className="flex flex-col gap-y-2 2xl:gap-y-3 !p-4">
                {CLASSROOM_OPTIONS.map(
                  ({ name }: { name: string; isActive: boolean }, index: number) => (
                    <button
                      className="!text-sm 2xl:!text-base p-1 flex flex-row gap-2 items-center cursor-pointer"
                      key={index}
                      onClick={() => handleFilterChange(name)}
                    >
                      {name}
                    </button>
                  ),
                )}
              </Box>
            </CWPopover>
            <CWPopover
              actionComponent={
                <>
                  All Activities <CaretDown className="ml-2" />
                </>
              }
              buttonProps={{
                isRounded: false,
                className: "!rounded-lg! text-sm w-full min-w-fit!",
              }}
            >
              <Box paddingY={1} className="flex flex-col gap-y-2 2xl:gap-y-3 p-4!">
                {ACTIVITIES_OPTIONS.map(
                  ({ name }: { name: string; isActive: boolean }, index: number) => (
                    <button
                      className="text-xs! 2xl:text-base! p-1 flex flex-row gap-2 items-center cursor-pointer"
                      key={index}
                      onClick={() => handleFilterChange(name)}
                    >
                      {name}
                    </button>
                  ),
                )}
              </Box>
            </CWPopover>
          </Box>
        ) : null}
      </Box>

      {/* Tabs */}
      <Box className="flex items-center gap-2 border-b! border-border-lighten! w-full">
        {[
          { href: "/admin/rooms/classes", label: "Classes" },
          { href: "/admin/rooms/activities", label: "Activities" },
        ].map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`text-sm! font-normal! pb-2 px-3 ${
                active
                  ? "font-medium! border-b! border-brandColor-active! text-brandColor-active!"
                  : "text-[#475467]"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </Box>

      {children}
    </Box>
  );
}
