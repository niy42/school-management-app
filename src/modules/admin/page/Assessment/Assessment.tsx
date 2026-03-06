"use client";

import { Table } from "@/modules/shared/component/Table";
import { PaginationControls } from "@/modules/shared/component/Pagination";
import { useState } from "react";
import { InsightCard } from "@/components/InsightCard";
import { Box, IconButton } from "@mui/material";
import ListIcon from "@/modules/shared/assets/svgs/list-icon.svg";
import GridIcon from "@/modules/shared/assets/svgs/grid-icon.svg";
import PlusIcon from "@/modules/shared/assets/svgs/plus-icon.svg";
import MoreIcon from "@/modules/shared/assets/svgs/more.svg";
import { TextField } from "@/modules/shared/component/TextField";
import { useAssessment } from "./hook/useAssessment";
import ConfirmModal from "@/components/ConfirmModal/confirmModal";
import { showToast } from "@/modules/shared/component/Toast";
import { TrashIcon } from "lucide-react";

export function AssessmentsPage() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(2);
  const [deleteModal, setDeleteModal] = useState(false);
  const [archiveModal, setArchiveModal] = useState(false);

  const { assessmentHeader, assessmentTableData } = useAssessment({
    setDeleteModal,
    setArchiveModal,
  });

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
      setCurrentPage(1); // Reset to page 1 on rows change
    }
  };
  const totalItems = assessmentTableData.length;

  return (
    <Box className="h-full space-y-6">
      <Box className="grid grid-cols-3 gap-4">
        <InsightCard name="Completed" value={4} />
        <InsightCard name="Pending" value={54} />
        <InsightCard name="Observations" value={65} />
      </Box>

      {/* <div className="bg-white rounded-2xl overflow-hidden px-4 py-4 flex-1"> */}
      <div className="flex items-center justify-end gap-4 mb-3">
        <div className="flex items-center gap-4">
          {/* <div className="relative w-64">
              <TextField isSearch placeholder="Search by ID, Name, or Subject" />
            </div> */}

          {/* <Box className="flex items-center gap-1">
            <IconButton className="!bg-[#FEB92B]">
              <ListIcon />
            </IconButton>
            <IconButton className="!bg-[#FEB92B]">
              <GridIcon />
            </IconButton>
            <IconButton className="!bg-[#FEB92B]">
              <PlusIcon />
            </IconButton>
          </Box> */}
        </div>
      </div>

      <Table
        headers={assessmentHeader}
        tableData={assessmentTableData}
        headerRowClassName="!bg-[#F9FAFB] !border-b !border-[#E4E7EC] !text-sm"
        headerCellClassName="!text-dark font-avenir !font-medium !text-center first:!text-left"
        bodyCellClassName="!text-dark !text-base w-[200px] !font-medium font-avenir !text-center first:!text-left align-middle !py-4"
        bodyRowClassName="border-b border-[#E4E7EC] last:border-0"
        tableContainerClassName="!border !border-[#E4E7EC] !rounded-lg !overflow-hidden !bg-white"
        isCollapse={true}
        isCondense={true}
      />

      {/* Pagination */}
      <Box className="flex justify-center">
        <PaginationControls
          currentPage={currentPage}
          rowsPerPage={rowsPerPage}
          totalItems={totalItems}
          onPageChange={handlePageChange}
          isCondense
          bottomTableClasses="!text-xs"
        />
      </Box>
      {/* <div className="flex justify-center pt-4"> */}
      {/* <PaginationControls
            currentPage={1}
            totalPages={17}
            onPageChange={(page: number) => console.log('Page changed:', page)}
          /> */}
      {/* </div> */}
      {/* </div> */}
      <ConfirmModal
        open={archiveModal}
        onClose={() => setArchiveModal(false)}
        onConfirm={() => {
          setArchiveModal(false);
          showToast({
            message: "Assessment Archived",
            description: "The Assessment has been successfully archived.",
            severity: "success",
            duration: 3000,
          });
        }}
        icon={<TrashIcon />}
        title="Archive Assessment"
        description="You can restore this assessment anytime from the archived section."
        confirmLabel="Archive"
        cancelLabel="Cancel"
      />
      <ConfirmModal
        open={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={() => {
          setDeleteModal(false);
          showToast({
            message: "Assessment Deleted",
            description: "The assessment has been successfully deleted.",
            severity: "success",
            duration: 3000,
          });
        }}
        icon={<TrashIcon />}
        title="Deleted Assessment"
        description="This action cannot be undone. Once deleted, all related data will be permanently removed."
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </Box>
  );
}
