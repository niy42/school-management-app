"use client";

import { classDetails, routeRoleMessages } from "@/constants";
import Image from "next/image";
import React, { useState } from "react";
import Notifications from "../../../admin/component/Notifications/notifications";
import SearchMenu from "../../../../components/SearchMenu/searchMenu";

import BellIcon from "@/modules/shared/assets/svgs/bell-icon.svg";
import { ReusableInput } from "../CustomInputField";
import SearchIcon from "@mui/icons-material/Search";
import { usePathname } from "next/navigation";
import { CWPopover } from "../Popover";
import { Box, Typography } from "@mui/material";

interface HeaderProps {
  role: "admin" | "staff";
}

export const Header: React.FC<HeaderProps> = ({ role }) => {
  const pathname = usePathname();

  const baseMessage =
    role === "admin"
      ? classDetails.adminText
      : role === "staff"
        ? classDetails.staffText
        : classDetails.parentText;

  const dynamicMessage = routeRoleMessages[pathname] || baseMessage;

  return (
    <header className="flex justify-between w-full items-center py-4 px-12 bg-white">
      <CWPopover
        actionComponent={
          <div className=" !text-black flex flex-row gap-2 items-center !font-normal">
            <SearchIcon className="text-mediumGray p-0.5" />
            <Typography className="!font-normal !text-sm !text-grey-5">Search here</Typography>
          </div>
        }
        buttonProps={{
          className:
            "!font-medium !text-white py-3 !bg-header-gray max-w-md w-full px-4 !rounded-lg  gap-x-1 2xl:!text-base !text-sm !flex !items-start !justify-start  !h-[35px] !max-h-[35px]",
        }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        <Box paddingY={1} className="p-4 max-w-lg">
          <SearchMenu />
        </Box>
      </CWPopover>

      {/* <div className="flex relative items-center gap-4">
        <div className="relative">
          <div
            className="cursor-pointer bg-gray-100 rounded-full h-8 w-14 flex gap-1.5 items-center justify-center hover:bg-gray-200 transition-colors"
            onClick={handleBellToggle}
          >
            <BellIcon />
            <div className=" bg-red-500 text-white text-xs rounded-full h-3.5 w-3.5 flex items-center justify-center">
              4
            </div>
          </div>
          <Notifications open={openBell} onClose={handleBellClose} />
        </div>
      </div> */}
      <Notifications />
    </header>
  );
};
