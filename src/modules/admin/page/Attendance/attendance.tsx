"use client";

import { useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import { Button } from "@/modules/shared/component/Button";
import { ChildrenTab, ReportTab, TeachersTab } from "./component/allTabs";
import DownloadIcon from "@/modules/shared/assets/svgs/download-icon.svg";
import useAttendance from "./hook/useAttendance";
import ExpandMoreIcon from "@/modules/shared/assets/svgs/downIcon.svg";
import FilterPopover from "@/modules/shared/component/FilterPopover/filterPopover";

const tabs = [
  { label: "Children", component: <ChildrenTab /> },
  { label: "Teachers", component: <TeachersTab /> },
  { label: "Reports", component: <ReportTab /> },
];

export default function AttendancePage() {
  const [tab, setTab] = useState(0);
  const {
    gradeAnchorEl,
    setGradeAnchorEl,
    setTimeAnchorEl,
    ReportAnchorEl,
    setReportAnchorEl,
    TimeAnchorEl,
    gradeFilters,
    timeFilters,
    reportFilters,
    selectedGradeFilter,
    selectedReportFilter,
    selectedTimeFilter,
    handleOpenReportFilter,
    setSelectedReportFilter,
    setSelectedTimeFilter,
    setSelectedGradeFilter,
    handleTimeFilterChange,
    handleGradeFilterChange,
    handleReportFilterChange,
    handleOpenGradeFilter,
    handleOpenTimeFilter,
  } = useAttendance();

  //   const handleSelectGradeFilter = (filter: string) => {
  //     setSelectedGradeFilter(filter !== 'All' ? filter : '');
  //     handleGradeFilterChange(filter);
  //     setAnchorEl(null);
  //   };

  return (
    <Box className="h-full w-full px-4 lg:px-5 pt-6">
      <Box className="flex justify-between items-center ">
        <h2 className="text-2xl font-semibold text-[#1F2937] mb-">Attendance</h2>

        <div className="flex gap-3">
          {tab === 0 && (
            <>
              {" "}
              <button
                onClick={handleOpenTimeFilter}
                className="flex items-center p-2 justify-around gap-2 h-10 w-24 text-gray-700 rounded-lg cursor-pointer border border-gray-200"
              >
                <span className="text-sm font-medium">{selectedTimeFilter}</span>
                <ExpandMoreIcon className="" />
              </button>
              <button
                onClick={handleOpenGradeFilter}
                className="flex items-center justify-around gap-2 h-10 w-36 text-gray-700 rounded-lg cursor-pointer border border-gray-200"
              >
                <span className="text-sm font-medium">{selectedGradeFilter}</span>
                <ExpandMoreIcon className="" />
              </button>
            </>
          )}
          {tab === 1 && (
            <>
              {" "}
              <button
                onClick={handleOpenTimeFilter}
                className="flex items-center p-2 justify-around gap-2 h-10 w-24 text-gray-700 rounded-lg cursor-pointer border border-gray-200"
              >
                <span className="text-sm font-medium">{selectedTimeFilter}</span>
                <ExpandMoreIcon className="" />
              </button>
              <button
                onClick={handleOpenGradeFilter}
                className="flex items-center justify-around gap-2 h-10 w-36 text-gray-700 rounded-lg cursor-pointer border border-gray-200"
              >
                <span className="text-sm font-medium">{selectedGradeFilter}</span>
                <ExpandMoreIcon className="" />
              </button>
            </>
          )}
          {tab === 2 && (
            <>
              {" "}
              <button
                onClick={handleOpenTimeFilter}
                className="flex items-center p-2 justify-around gap-2 h-10 w-24 text-gray-700 rounded-lg cursor-pointer border border-gray-200"
              >
                <span className="text-sm font-medium">{selectedTimeFilter}</span>
                <ExpandMoreIcon className="" />
              </button>
              <button
                onClick={handleOpenReportFilter}
                className="flex items-center justify-around gap-2 h-10 w-32 text-gray-700 rounded-lg cursor-pointer border border-gray-200"
              >
                <span className="text-sm font-medium">{selectedReportFilter}</span>
                <ExpandMoreIcon className="" />
              </button>
              <Button
                className="!rounded-lg"
                startIcon={<DownloadIcon />}
                onClick={() => alert("Downloading...")}
              >
                Download Report (PDF)
              </Button>
            </>
          )}
        </div>
      </Box>

      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        className="border-b border-gray-200/80"
        textColor="primary"
        indicatorColor="primary"
        sx={{
          "& .MuiTab-root": {
            textTransform: "none",
            fontSize: "14px",
            fontWeight: 400,
            color: "#9CA3AF",
            paddingBottom: "6px",
          },
          "& .MuiTab-root.Mui-selected": {
            color: "#008080",
            fontWeight: 500,
          },
          "& .MuiTabs-indicator": {
            backgroundColor: "#008080",
            height: "1px",
          },
        }}
      >
        {tabs.map((t, i) => (
          <Tab key={i} label={t.label} />
        ))}
      </Tabs>

      <Box className="pt-4">{tabs[tab].component}</Box>

      <FilterPopover
        open={Boolean(gradeAnchorEl)}
        anchorEl={gradeAnchorEl}
        onClose={() => setGradeAnchorEl(null)}
        options={gradeFilters}
        onSelect={(value) => {
          setSelectedGradeFilter(value);
          handleGradeFilterChange(value);
        }}
        width={150}
      />

      <FilterPopover
        open={Boolean(ReportAnchorEl)}
        anchorEl={ReportAnchorEl}
        onClose={() => setReportAnchorEl(null)}
        options={reportFilters}
        onSelect={(value) => {
          setSelectedReportFilter(value);
          handleReportFilterChange(value);
        }}
        width={130}
      />
      <FilterPopover
        open={Boolean(TimeAnchorEl)}
        anchorEl={TimeAnchorEl}
        onClose={() => setTimeAnchorEl(null)}
        options={timeFilters}
        onSelect={(value) => {
          setSelectedTimeFilter(value);
          handleTimeFilterChange(value);
        }}
        width={150}
      />

      {/* <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        {filters.map(({ filter }: { filter: string }, index: number) => (
          <MenuItem key={index} onClick={() => handleSelectFilter(filter)}>
            {filter}
          </MenuItem>
        ))}
      </Menu> */}
    </Box>
  );
}
