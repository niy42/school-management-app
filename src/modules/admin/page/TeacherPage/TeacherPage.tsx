"use client";

import { Table } from "@/modules/shared/component/Table";
import { PaginationControls } from "@/modules/shared/component/Pagination/Pagination";
import { useState } from "react";
import { InsightCard } from "@/components/InsightCard";
import { Box, IconButton, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import PlusIcon from "@/modules/shared/assets/svgs/plus-icon.svg";
import MoreIcon from "@/modules/shared/assets/svgs/more.svg";
import { Button } from "@/modules/shared/component/Button";
import EllipsesIcon from "@/modules/shared/assets/svgs/ellipses.svg";
import TeacherRowActions from "@/modules/admin/component/TeacherRowActions/teacherRowActions";
import useTeachersPage from "./hooks/useTeachersPage";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import ConfirmModal from "@/components/ConfirmModal/confirmModal";
import TrashIcon from "@/modules/shared/assets/svgs/trashicon.svg";
import WarnIcon from "@/modules/shared/assets/svgs/warnIcon.svg";
import { showToast } from "@/modules/shared/component/Toast";

export default function TeachersPage() {
  const { selectedFilter, teachers } = useTeachersPage();
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [selectedTeacherIdx, setSelectedTeacherIdx] = useState<number | null>(null);
  const [deactivateModalOpen, setDeactivateModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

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

  const renderRowActions = (idx: number) => (
    <TeacherRowActions
      onView={() => {
        router.push(`${DashboardRoutes.teachers}/${idx}`);
      }}
      onEdit={() => {
        router.push(`${DashboardRoutes.teachers}/${idx}/edit`);
      }}
      onDeactivate={() => {
        setSelectedTeacherIdx(idx);
        setDeactivateModalOpen(true);
      }}
      onDelete={() => {
        setSelectedTeacherIdx(idx);
        setDeleteModalOpen(true);
      }}
    />
  );

  const handleDeactivate = () => {
    showToast({
      message: "Teacher Deactivated",
      description: "The teacher has been successfully deactivated.",
      severity: "success",
      duration: 3000,
    });
    setDeactivateModalOpen(false);
  };

  const handleDelete = () => {
    showToast({
      message: "Teacher Deleted",
      description: "The teacher has been successfully deleted.",
      severity: "success",
      duration: 3000,
    });
    setDeleteModalOpen(false);
  };

  const rows = teachers.map((owner, idx) => ({
    0: owner.name,
    1: owner.subject,
    2: owner.classes,
    3: owner.phone,
    4: owner.address,
    5: renderRowActions(idx),
  }));

  const paginatedData = rows.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);
  const totalItems = teachers.length;

  return (
    <Box className="h-full p-5 space-y-6">
      <Box className="flex items-center justify-between">
        <Typography className="!text-xl !font-semibold">Teachers</Typography>
        <Button
          className="!rounded-lg"
          startIcon={<PlusIcon />}
          onClick={() => router.push(DashboardRoutes.addTeacher)}
        >
          Add Teacher
        </Button>
      </Box>

      <Box className="grid grid-cols-4 gap-4">
        <InsightCard name="Total Staffs" value={1000} />
        <InsightCard name="Currently Present" value={54} />
        <InsightCard name="Lead Teachers" value={65} />
        <InsightCard name="Assistant Teachers" value={10} />
      </Box>

      <Box className="!pb-4 rounded-xl">
        <Box className="bg-white rounded-xl border !border-border-table">
          <Table
            headers={[" Name", "Subject", "Class", "Phone Number", "Address", "Action"]}
            tableData={paginatedData}
            isCollapse
            centeredHeaderIndex={[1, 2, 3, 4]}
            rightAlignedIndex={[5]}
            className="relative"
          />
          {/* <Popover
            open={Boolean(anchorEl)}
            anchorEl={anchorEl}
            onClose={() => setAnchorEl(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            PaperProps={{
              className: "!rounded-lg !shadow-lg",
            }}
          >
            <Box className="flex flex-col gap-2 p-2">
              <button
                onClick={() => handleMenuAction("view")}
                className="text-left px-4 py-2 hover:bg-gray-100 rounded text-sm"
              >
                View
              </button>
              <button
                onClick={() => handleMenuAction("edit")}
                className="text-left px-4 py-2 hover:bg-gray-100 rounded text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => handleMenuAction("deactivate")}
                className="text-left px-4 py-2 hover:bg-gray-100 rounded text-sm text-yellow-600"
              >
                Deactivate
              </button>
              <button
                onClick={() => handleMenuAction("delete")}
                className="text-left px-4 py-2 hover:bg-gray-100 rounded text-sm text-red-600"
              >
                Delete
              </button>
            </Box>
          </Popover> */}
        </Box>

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
      </Box>

      <ConfirmModal
        open={deactivateModalOpen}
        onClose={() => setDeactivateModalOpen(false)}
        onConfirm={handleDeactivate}
        icon={<WarnIcon />}
        title="Are you sure you want to deactivate this teacher?"
        description="You will be able to reactivate this teacher later."
        confirmLabel="Deactivate"
        cancelLabel="Cancel"
      />

      <ConfirmModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDelete}
        icon={<TrashIcon />}
        title="Are you sure you want to delete this teacher?"
        description="This action cannot be undone. Once deleted, all related data will be permanently removed."
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </Box>
  );
}
