"use client";

import { InsightCard } from "@/components/InsightCard";
import { PaginationControls } from "@/modules/shared/component/Pagination";
import { Table } from "@/modules/shared/component/Table";
import ProfileInfoCard from "@/modules/shared/component/ProfileInfoCard/profileInfoCard";
import { useNavigation } from "@/utils/hooks/useNavigation";
import { Box } from "@mui/material";
import ExpandMoreIcon from "@/modules/shared/assets/svgs/downIcon.svg";
import useAttendance, { BaseRow } from "./hook/useAttendance";
import FilterPopover from "@/modules/shared/component/FilterPopover/filterPopover";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { IconButton } from "@mui/material";

type ProfilePageProps = {
  title?: string;
  selectedItem: BaseRow | undefined;
  infoData: { name?: string; label?: string; value: string | number }[];
  tableHeaders?: string[];
  topCards?: ProfilePageProps["infoData"];
  tableData?: (string | number)[][];
};

export default function ProfilePage({
  selectedItem,
  title,
  infoData,
  tableHeaders = [],
  tableData = [],
  topCards = [],
}: ProfilePageProps) {
  const navigate = useNavigation();
  const {
    currentPage,
    handlePageChange,
    rowsPerPage,
    selectedTimeFilter,
    TimeAnchorEl,
    timeFilters,
    setSelectedTimeFilter,
    handleTimeFilterChange,
    setTimeAnchorEl,
    handleOpenTimeFilter,
    statusStyles,
  } = useAttendance();
  const status = selectedItem?.status?.props?.status;

  return (
    <Box className="w-full min-h-screen flex flex-col gap-6 px-8 py-5">
      {/* {title && <section>{title}</section>} */}
      <div className="flex gap-2 justify-between items-center w-full">
        <div className="flex items-center justify-start gap-4">
          <IconButton
            onClick={() => navigate.back()}
            size="small"
            className="!rounded-full !border !border-gray-200"
          >
            <ChevronLeftIcon fontSize="inherit" />
          </IconButton>
          <span className="font-semibold">{selectedItem?.name}</span>
          <span className={`px-3 py-1 rounded-full text-xs ${statusStyles[status]}`}>
            {" "}
            {status}
          </span>
        </div>
        <button
          onClick={handleOpenTimeFilter}
          className="flex items-center p-2 justify-around gap-2 h-10 w-24 text-gray-700 rounded-lg cursor-pointer border border-gray-200"
        >
          <span className="text-sm font-medium">{selectedTimeFilter}</span>
          <ExpandMoreIcon className="" />
        </button>
      </div>

      <ProfileInfoCard title={title} data={infoData} />
      <Box className="grid grid-cols-5 gap-4">
        {topCards?.map(({ name, value }, index) => (
          <div key={index}>
            {" "}
            <InsightCard name={name ?? ""} value={value} percent={""} />
          </div>
        ))}
      </Box>

      {tableData.length >= 0 && (
        <div className="flex flex-col flex-1 gap-4 bg-white rounded-lg p-4">
          <div className="relative left-2">Attendance logs</div>
          <hr className="w-full border-gray-200 " />
          <Box className="mt-1">
            <Table
              headers={tableHeaders}
              tableData={tableData}
              tableClassName="text-sm"
              tableContainerClassName="border border-gray-200"
              centeredHeaderIndex={[6]}
            />
          </Box>

          <Box className="pb-10 flex justify-between items-center">
            <PaginationControls
              currentPage={currentPage}
              rowsPerPage={rowsPerPage}
              totalItems={tableData.length}
              onPageChange={handlePageChange}
            />
          </Box>
        </div>
      )}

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
    </Box>
  );
}
