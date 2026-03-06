"use client";

import { Table } from "@/modules/shared/component/Table";
import { PaginationControls } from "@/modules/shared/component/Pagination/Pagination";
import { useState } from "react";
import { InsightCard } from "@/components/InsightCard";
import { Box } from "@mui/material";
import ClassroomRowActions from "@/modules/admin/component/ClassroomRowActions";
import useClassroomPage from "./hooks/useClassroomPage";
import { useRouter } from "next/navigation";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import ConfirmModal from "@/components/ConfirmModal/confirmModal";
import TrashIcon from "@/modules/shared/assets/svgs/trashicon.svg";
import WarnIcon from "@/modules/shared/assets/svgs/warnIcon.svg";
import { showToast } from "@/modules/shared/component/Toast";

export default function ClassroomPage() {
  const { selectedFilter, classrooms } = useClassroomPage();
  const router = useRouter();

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selectedClassroomIdx, setSelectedClassroomIdx] = useState<number | null>(null);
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
    <ClassroomRowActions
      onView={() => {
        router.push(`${DashboardRoutes.classRooms}/${idx}`);
      }}
      onEdit={() => {
        router.push(`${DashboardRoutes.classRooms}/${idx}/edit`);
      }}
      onManageStudents={() => {
        console.log("manage students for", classrooms[idx]);
      }}
      onManageStaffs={() => {
        console.log("manage staffs for", classrooms[idx]);
      }}
      onDeactivate={() => {
        setSelectedClassroomIdx(idx);
        setDeactivateModalOpen(true);
      }}
      onDelete={() => {
        setSelectedClassroomIdx(idx);
        setDeleteModalOpen(true);
      }}
    />
  );

  const rows = classrooms.map((classroom, idx) => ({
    0: classroom.name,
    1: classroom.age,
    2: classroom.capacity,
    3: classroom.student,
    4: classroom.staff,
    5: renderRowActions(idx),
  }));

  const paginatedData = rows.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);
  const totalItems = classrooms.length;

  const handleDeactivate = () => {
    showToast({
      message: "Classroom Deactivated",
      description: "The classroom has been successfully deactivated.",
      severity: "success",
      duration: 3000,
    });
    setDeactivateModalOpen(false);
    setSelectedClassroomIdx(null);
  };

  const handleDelete = () => {
    showToast({
      message: "Classroom Deleted",
      description: "The classroom has been successfully deleted.",
      severity: "success",
      duration: 3000,
    });
    setDeleteModalOpen(false);
    setSelectedClassroomIdx(null);
  };

  return (
    <Box className="h-full space-y-6">
      <Box className="grid grid-cols-4 gap-4">
        <InsightCard name="Active Classroom" value={10} />
        <InsightCard name="Total Enrolled" value={54} />
        <InsightCard name="Total Capacity" value={65} />
        <InsightCard name="Total Staff" value={10} />
      </Box>

      <Box className="!pb-4 rounded-2xl">
        <Box className="bg-white rounded-2xl border !border-border-table">
          <Table
            headers={[
              " Name",
              "Age Range",
              "Capacity",
              "Student Enrolled",
              "Assigned Staff",
              "Action",
            ]}
            tableData={paginatedData}
            isCollapse
            centeredHeaderIndex={[1, 2, 3, 4]}
            rightAlignedIndex={[5]}
          />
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
        title="Are you sure you want to deactivate this classroom?"
        description="You will be able to reactivate this classroom later."
        confirmLabel="Deactivate"
        cancelLabel="Cancel"
      />

      <ConfirmModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDelete}
        icon={<TrashIcon />}
        title="Are you sure you want to delete this classroom?"
        description="This action cannot be undone. Once deleted, all related data will be permanently removed."
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </Box>
  );
}
