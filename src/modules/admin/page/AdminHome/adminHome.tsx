"use client";

import ActivityFeed from "@/components/ActivityFeed/activityFeed";
import EarningsChart from "@/components/Charts/EarningsChart/earningsChart";
import { ClassAttendanceChart } from "@/modules/admin/component/ClassAttendanceChart";
import { ClassStatsChart } from "@/components/ClassStatsChart";
import { DashboardDataCard } from "@/modules/admin/component/DashboardDataCard";
import {
  dashboardAdminDataCards,
  dashboardParentDataCards,
  dashboardStaffDataCards,
} from "@/constants";
import { Box, Typography } from "@mui/material";
import useAdminDashboard from "./hook/adminDashboard";


export const AdminHome = ({ role }: { role: string }) => {
  const { earningsData, activities, sampleMessages } = useAdminDashboard();
  const dashboardCards =
    role === "admin"
      ? dashboardAdminDataCards
      : role === "staff"
        ? dashboardStaffDataCards
        : dashboardParentDataCards;

  return (
    <>
      <Box className="h-auto flex gap-3 p-5 !bg-dashboard-bg">
        <Box className="h-auto flex pb-4 flex-col gap-6 overflow-auto hide-scrollbar w-full">
          <Typography className="!text-2xl !text-text-primary !font-semibold">Dashboard</Typography>
          <Box className="flex gap-4">
            {dashboardCards?.map(
              (
                { title, value, percentage }: { title: string; value: number; percentage?: string },
                index: number,
              ) => (
                <DashboardDataCard
                  title={title}
                  value={value}
                  percentage={percentage}
                  key={index}
                />
              ),
            )}
          </Box>

          <Box className="flex gap-4 h-[410px] ">
            <ClassStatsChart className="w-[720px]" />
            <ClassAttendanceChart className="w-full" />
          </Box>

          <EarningsChart data={earningsData} />
        </Box>
        {/* <Box className="md:flex w-full flex-col gap-2 basis-[25%] hidden">
          <ActivityFeed
            month={8} // September (0 = Jan)
            year={2026}
            activeDay={25}
            activities={activities}
          />
          <MessagesCard messages={sampleMessages} />
        </Box> */}
      </Box>
    </>
  );
};
