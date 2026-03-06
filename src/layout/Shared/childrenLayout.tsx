"use client";

import React from "react";
import { Typography, IconButton, Box } from "@mui/material";

import { useRouter, usePathname, useSearchParams, useParams } from "next/navigation";
import CaretBack from "@/modules/shared/assets/svgs/chevron-back.svg";
import { Button } from "@/modules/shared/component/Button";
import { DashboardRoutes } from "@/routes/dashboard.routes";

interface ChildrenLayoutProps {
  title?: string;
  showNextButton?: boolean;
  onBack?: () => void;
  onNext?: () => void;
  children?: React.ReactNode;
  buttonContent?: React.ReactNode;
}

export const ChildrenLayout: React.FC<ChildrenLayoutProps> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();

  const isEdit = pathname.includes("edit");
  const { id } = useParams();

  return (
    <Box className={`w-full border-[#E5E7EB] rounded-t-xl p-5`}>
      <Box className="flex items-center justify-between"></Box>

      {children && (
        <Box className="mb-5 flex flex-col items-start space-y-6 w-full">{children}</Box>
      )}
    </Box>
  );
};
