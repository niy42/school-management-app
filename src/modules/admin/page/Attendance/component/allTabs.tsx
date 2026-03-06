import { PaginationControls } from "@/modules/shared/component/Pagination";
import { Box } from "@mui/material";
import useAttendance from "../hook/useAttendance";
import React from "react";
import { Table } from "@/modules/shared/component/Table";
import { InsightCard } from "@/components/InsightCard";
import { AttendanceBarChart } from "@/components/AttendanceBarChart";
import { AttendanceStatusChart } from "@/components/AttendanceStatusChart";
import AttendanceTrendChart from "@/components/Charts/AttendanceTrendChart/AttendanceTrendChart";
import { getHeaders } from "@/utils/helpers";
import { attendanceTrendData } from "../../AttendanceReports/AttendanceReports.constants";

export function TeachersTab() {
  const { handlePageChange, teacherData, PaginatedTeacher_v2, rowsPerPage, currentPage } =
    useAttendance();
  const headers = getHeaders("teacher");

  return (
    <Box>
      <div className="flex flex-col flex-1 gap-6">
        <Box className="mt-4">
          <Table
            headers={headers}
            tableData={PaginatedTeacher_v2}
            tableClassName="text-sm"
            centeredHeaderIndex={[6]}
          />
        </Box>

        {/* PAGINATION */}
        <Box className="pb-10 flex justify-between items-center">
          <PaginationControls
            currentPage={currentPage}
            rowsPerPage={rowsPerPage}
            totalItems={teacherData.length}
            onPageChange={handlePageChange}
          />
        </Box>
      </div>
    </Box>
  );
}

export function ChildrenTab() {
  const { handlePageChange, childrenData, PaginatedChildren_v2, currentPage, rowsPerPage } =
    useAttendance();

  const childrenHeaders = getHeaders("child");

  return (
    <Box>
      <div className="flex flex-col flex-1 gap-6">
        <Box className="mt-4">
          <Table
            headers={childrenHeaders}
            tableData={PaginatedChildren_v2}
            tableClassName="text-sm"
            centeredHeaderIndex={[6]}
          />
        </Box>

        {/* PAGINATION */}
        <Box className="pb-10 flex justify-between items-center">
          <PaginationControls
            currentPage={currentPage}
            rowsPerPage={rowsPerPage}
            totalItems={childrenData.length}
            onPageChange={handlePageChange}
          />
        </Box>
      </div>
    </Box>
  );
}

export function ReportTab() {
  const topCards = [
    { name: "Overall attendance rate", value: "91.2%" },
    { name: "Most Present Class", value: "Grade 3" },
    { name: "Highest Absentee Class", value: "Grade 1" },
    { name: "Lateness Rate", value: "8.2%" },
  ];
  return (
    <Box className="p-2 space-y-6 flex flex-col h-full">
      <Box className="grid grid-cols-4 gap-4">
        {topCards?.map(({ name, value }, index) => (
          <div key={index}>
            {" "}
            <InsightCard name={name} value={value} percent={index === 0 ? "2.8%" : ""} />
          </div>
        ))}
      </Box>

      <div>
        <AttendanceTrendChart data={attendanceTrendData} />
      </div>

      <div>
        <AttendanceBarChart />
      </div>

      <div>
        <AttendanceStatusChart />
      </div>
    </Box>
  );
}
