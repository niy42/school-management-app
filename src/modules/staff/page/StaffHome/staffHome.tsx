/* eslint-disable react/jsx-key */
import { ClassAttendanceChart } from "@/modules/admin/component/ClassAttendanceChart";
import { ClassStatsChart } from "@/components/ClassStatsChart";
import { DashboardActivities } from "@/modules/admin/component/DashboardActivities";
import { DashboardDataCard } from "@/modules/admin/component/DashboardDataCard";
import {
  dashboardAdminDataCards,
  dashboardParentDataCards,
  dashboardStaffDataCards,
} from "@/constants";
import { Box } from "@mui/material";

export const StaffHome = ({ role }: { role: string }) => {
  const dashboardCards =
    role === "admin"
      ? dashboardAdminDataCards
      : role === "staff"
        ? dashboardStaffDataCards
        : dashboardParentDataCards;

  return (
    <Box className="h-full flex flex-col gap-4 overflow-auto hide-scrollbar">
      <Box className="flex gap-4">
        {dashboardCards?.map(({ title, value }: { title: string; value: number }) => (
          <DashboardDataCard title={title} value={value} />
        ))}
      </Box>

      <Box className="flex gap-4 h-[390px]">
        <ClassStatsChart className="w-[310px]" />
        <ClassAttendanceChart className="flex-1" />
      </Box>

      <DashboardActivities />
    </Box>
  );
};
