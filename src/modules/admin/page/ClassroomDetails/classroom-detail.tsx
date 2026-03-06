"use client";

import type React from "react";
import { useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/modules/shared/component/Button";
import EditIcon from "@/modules/shared/assets/svgs/editIcon.svg";
import ArrowLeftIcon from "@/modules/shared/assets/svgs/chevron-back.svg";
import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";
import Image from "next/image";
import { Table } from "@/modules/shared/component/Table";
import { PaginationControls } from "@/modules/shared/component/Pagination/Pagination";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import ConfirmModal from "@/components/ConfirmModal/confirmModal";
import WarnIcon from "@/modules/shared/assets/svgs/warnIcon.svg";
import TrashIcon from "@/modules/shared/assets/svgs/trashicon.svg";
import { useClassroomDetail } from "./hooks/useClassroomDetail";
import { InsightCard } from "@/components/InsightCard";

export const ClassroomDetail: React.FC = () => {
  const router = useRouter();
  const { classId } = useParams<{ classId: string }>();
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const {
    classroom,
    enrolledChildren,
    deactivateModalOpen,
    setDeactivateModalOpen,
    deleteModalOpen,
    setDeleteModalOpen,
    handleDeactivate,
    handleDelete,
  } = useClassroomDetail(classId as string);

  if (!classroom) {
    return <div className="p-5">Classroom not found</div>;
  }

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

  const rows = enrolledChildren.map((child) => ({
    0: child.name,
    1: child.age,
    2: child.enrolled,
  }));

  const paginatedData = rows.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);
  const totalItems = enrolledChildren.length;

  return (
    <Box className="h-full p-5 space-y-6">
      {/* Header */}
      <Box className="flex items-center justify-between">
        <Box className="flex items-center gap-3">
          <IconButton
            onClick={() => router.push(DashboardRoutes.classRooms)}
            className="!rounded-full !border !border-brandColor-active/20"
          >
            <Image src={LeftIcon || "/placeholder.svg"} alt="back" width={20} height={20} />
          </IconButton>
          <Box>
            <Typography className="!text-xl !font-semibold">{classroom.name}</Typography>
          </Box>
        </Box>
        <Button
          onClick={() => router.push(`${DashboardRoutes.classRooms}/${classId}/edit`)}
          className="!rounded-lg gap-2 !px-8"
        >
          Edit
        </Button>
      </Box>

      {/* Stats Cards */}
      <Box className="grid grid-cols-4 gap-4">
        <InsightCard name="Enrollment" value={`${classroom.enrolled}/${classroom.capacity}`} />
        <InsightCard name="Staff Assigned" value={classroom.staffAssigned} />
        <InsightCard name="Staff to Child Ratio" value={classroom.staffChildRatio} />
        <InsightCard name="Status" value={classroom.status} />
      </Box>

      {/* Enrolled Children Table */}
      <Box className=" rounded-2xl overflow-hidden flex flex-col gap-3 flex-1">
        <Box className="flex-1 !bg-white overflow-auto">
          <Table
            headers={["Name", "Age", "Date Enrolled"]}
            tableData={paginatedData}
            isCollapse
            centeredHeaderIndex={[2]}
          />
        </Box>

        <Box className="flex justify-center ">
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

      {/* Actions */}
      {/* <Box className="flex gap-3">
        <Button
          variant="outlined"
          onClick={() => setDeactivateModalOpen(true)}
          className="!text-yellow-600 !border-yellow-600"
        >
          Deactivate
        </Button>
        <Button
          variant="outlined"
          onClick={() => setDeleteModalOpen(true)}
          className="!text-red-600 !border-red-600"
        >
          Delete
        </Button>
      </Box> */}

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
};

export default ClassroomDetail;
