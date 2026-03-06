"use client";

import { useState } from "react";
import { InsightCard } from "@/components/InsightCard";
import { Box, Typography } from "@mui/material";
import { Table } from "@/modules/shared/component/Table";
import { useChildren } from "./hook/useChildren";
import { Button } from "@/modules/shared/component/Button";
import AddIcon from "@/modules/shared/assets/svgs/plus-icon-white.svg";
import { PaginationControls } from "@/modules/shared/component/Pagination/Pagination";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/components/ConfirmModal/confirmModal";
import WarnIcon from "@/modules/shared/assets/svgs/warnIcon.svg";
import TrashIcon from "@/modules/shared/assets/svgs/trashicon.svg";
import { showToast } from "@/modules/shared/component/Toast/toast";
import { CWPopover } from "@/modules/shared/component/Popover/popover";
import ExpandMoreIcon from "@/modules/shared/assets/svgs/downIcon.svg";

import FilterPopover from "@/modules/shared/component/FilterPopover/filterPopover";

export function ChildrenPage() {
  const {
    childrenTableData,
    tableHeaders,
    deactivateAccount,
    setDeactivateAccount,
    handleDeactivateConfirm,
    handleDeleteConfirm,
    deleteAccount,
    setDeleteAccount,
    gradeFilters,
    setSelectedGradeFilter,
    gradeAnchorEl,
    setGradeAnchorEl,
    handleOpenGradeFilter,
    selectedGradeFilter,
  } = useChildren("");
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedClassroom, setSelectedClassroom] = useState<string | null>(null);

  const handlePageChange = ({
    page,
    rowsPerPage: newRowsPerPage,
  }: {
    page: number;
    rowsPerPage: number;
  }) => {
    setCurrentPage(page);
    if (newRowsPerPage !== rowsPerPage) {
      setRowsPerPage(newRowsPerPage);
      setCurrentPage(1);
    }
  };

  const filteredData = selectedClassroom
    ? childrenTableData.filter((item) => {
        // Filter logic based on classroom - adjust based on your data structure
        return true;
      })
    : childrenTableData;

  const totalItems = filteredData.length;

  const handleDeactivate = () => {
    showToast({
      message: "Child Deactivated",
      description: "The child has been successfully deactivated.",
      severity: "success",
      duration: 3000,
    });
    setDeactivateAccount(false);
    handleDeactivateConfirm();
  };

  const handleDelete = () => {
    showToast({
      message: "Child Deleted",
      description: "The child has been successfully deleted.",
      severity: "success",
      duration: 3000,
    });
    setDeleteAccount(false);
    handleDeleteConfirm();
  };

  return (
    <Box className="space-y-6 flex flex-col h-full p-5">
      <Box className="w-full flex items-center justify-between">
        <Typography className="!font-bold !text-2xl !text-gray-900">Children</Typography>
        <Box className="gap-3 flex">
          <Button
            className="!rounded-lg"
            onClick={() => router.push(`${DashboardRoutes.addChildren}`)}
            startIcon={<AddIcon />}
          >
            Add Child
          </Button>
          {/* <CWPopover
            buttonProps={{
              className:
                "flex gap-2 items-center !rounded-lg !border !border-[#D0D5DD] !text-[#022F2F] !bg-transparent !px-4",
            }}
            actionComponent={
              <Box className="flex gap-2 items-center">

                <span className="text-sm">{selectedClassroom || "Filter by Classroom"}</span>
              </Box>
            }
          >
            <Box className="flex flex-col gap-2 min-w-[200px] p-2">
              <button
                className={`text-left px-3 py-2 rounded hover:bg-slate-100 text-sm ${
                  selectedClassroom === null ? "bg-slate-100 font-medium" : ""
                }`}
                onClick={() => setSelectedClassroom(null)}
              >
                All Classrooms
              </button>
              {classroomOptions.map((classroom) => (
                <button
                  key={classroom}
                  className={`text-left px-3 py-2 rounded hover:bg-slate-100 text-sm ${
                    selectedClassroom === classroom ? "bg-slate-100 font-medium" : ""
                  }`}
                  onClick={() => setSelectedClassroom(classroom)}
                >
                  {classroom}
                </button>
              ))}
            </Box>
          </CWPopover> */}
          <button
            onClick={handleOpenGradeFilter}
            className="flex items-center justify-around px-2 h-10 w-36 text-gray-700 rounded-lg cursor-pointer border border-gray-200"
          >
            <span className="text-sm font-medium">{selectedGradeFilter}</span>
            <ExpandMoreIcon className="" />
          </button>
          <FilterPopover
            open={Boolean(gradeAnchorEl)}
            anchorEl={gradeAnchorEl}
            onClose={() => setGradeAnchorEl(null)}
            options={gradeFilters}
            onSelect={(value) => {
              setSelectedGradeFilter(value);
            }}
            width={150}
          />
        </Box>
      </Box>

      <div className="grid grid-cols-3 gap-4">
        <InsightCard
          name="Total Children"
          className="h-[140px] !border !border-[#00808033] !rounded-lg"
          titleClassName="!text-[#002C51] !font-medium !text-base leading-6 tracking-normal"
          valueClassName="!text-2xl !font-bold !text-gray-900"
          value={totalItems}
        />
        <InsightCard
          name="Active Enrollments"
          className="h-[140px] !border !border-[#00808033] !rounded-lg"
          titleClassName="!text-[#002C51] !font-medium !text-base leading-6 tracking-normal"
          valueClassName="!text-2xl !font-bold !text-gray-900"
          value={4}
          percent="15%"
        />
        <InsightCard
          name="Average Development"
          className="h-[140px] !border !border-[#00808033] !rounded-lg"
          titleClassName="!text-[#002C51] !font-medium !text-base leading-6 tracking-normal"
          valueClassName="!text-2xl !font-bold !text-gray-900"
          value="82%"
        />
      </div>

      <div className="flex-1">
        <Table
          headers={tableHeaders}
          tableData={filteredData}
          headerRowClassName="!bg-[#F9FAFB] !border-b !border-[#E4E7EC] !text-sm"
          headerCellClassName="!text-dark font-avenir !font-medium !text-center"
          bodyCellClassName="!text-dark !text-base !font-medium font-avenir !text-center align-middle !py-4"
          bodyRowClassName="border-b border-[#E4E7EC] last:border-0"
          tableContainerClassName="!border !border-[#E4E7EC] !rounded-lg !overflow-hidden !bg-white"
          isCollapse={true}
          isCondense={true}
        />

        <Box className="flex justify-center pt-4">
          <PaginationControls
            currentPage={currentPage}
            rowsPerPage={rowsPerPage}
            totalItems={totalItems}
            onPageChange={handlePageChange}
            isCondense
            bottomTableClasses="!text-xs"
          />
        </Box>
      </div>

      <ConfirmModal
        open={deactivateAccount || deleteAccount}
        onClose={() => (deleteAccount ? setDeleteAccount(false) : setDeactivateAccount(false))}
        onConfirm={deleteAccount ? handleDelete : handleDeactivate}
        icon={deleteAccount ? <TrashIcon /> : <WarnIcon />}
        title={
          deleteAccount
            ? "Are you sure you want to delete this child?"
            : "Are you sure you want to deactivate this child?"
        }
        description={
          deleteAccount
            ? "This action cannot be undone. Once deleted, all related data will be permanently removed."
            : "You will be able to reactivate this child later."
        }
        confirmLabel={deleteAccount ? "Delete" : "Deactivate"}
        cancelLabel="Cancel"
      />
    </Box>
  );
}
