"use client";

import { Table } from "@/modules/shared/component/Table";
import { useState } from "react";
import { InsightCard } from "@/components/InsightCard";
import { Box } from "@mui/material";

import PlusIcon from "@/modules/shared/assets/svgs/plus-icon.svg";
import useCurriculum from "./hooks/useCurriculum";
import { useRouter } from "next/navigation";
import { PaginationControls } from "@/modules/shared/component/Pagination";
import CurriculumRowActions from "@/modules/admin/component/CurriculumRowActions/curriculumRowActions";
import { CWPopover } from "@/modules/shared/component/Popover/popover";
import { Button } from "@/modules/shared/component/Button";
import ConfirmModal from "@/components/ConfirmModal/confirmModal";
import TrashIcon from "@/modules/shared/assets/svgs/trashicon.svg";
import { showToast } from "@/modules/shared/component/Toast";
import { DashboardRoutes } from "@/routes/dashboard.routes";

interface StatsCardProps {
  completed: number;
  remaining: number;
  observations: number;
}

const headers = [
  "Curriculum Title",
  "Class",
  "Assigned Staff",
  "Subjects",
  "Last Updated",
  "Status",
  "Action",
];

export function CurriculumPage() {
  const { selectedFilter, curriculum, classrooms } = useCurriculum();
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedClassroom, setSelectedClassroom] = useState<string | null>(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [archiveModal, setArchiveModal] = useState(false);
  const [selectedCurriculumId, setSelectedCurriculumId] = useState<number | null>(null);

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

  const filteredCurriculum = selectedClassroom
    ? curriculum.filter((item) => item.classes === selectedClassroom)
    : curriculum;

  const getStatusBadge = (status: string) => {
    const base =
      "px-4 py-[3px] !max-w-[100px] text-xs font-medium rounded-full !w-full text-center";
    switch (status.toLowerCase()) {
      case "archived":
        return (
          <span className={`${base} !bg-badge-blue/15 w-full !text-badge-blue`}>Archived</span>
        );
      case "active":
        return <span className={`${base} bg-success-green/15 text-success-green`}>Active</span>;
      case "draft":
        return <span className={`${base} bg-badge-red/15 w-full text-badge-red`}>Draft</span>;
      default:
        return status;
    }
  };

  const renderRowActions = (idx: number) => {
    const item = filteredCurriculum[idx];
    return (
      <CurriculumRowActions
        status={item.status.toLowerCase() as "active" | "draft" | "archived"}
        onView={() => {
          router.push(`${DashboardRoutes.viewCurriculum.replace(":id", idx.toString())}`);
        }}
        onEdit={() => {
          router.push(`${DashboardRoutes.editCurriculum.replace(":id", idx.toString())}`);
        }}
        onPublish={() => {
          showToast({
            message: "Curriculum Published",
            description: "The curriculum has been successfully published.",
            severity: "success",
            duration: 3000,
          });
        }}
        onRestore={() => {
          showToast({
            message: "Curriculum Restored",
            description: "The curriculum has been successfully restored.",
            severity: "success",
            duration: 3000,
          });
        }}
        onArchive={() => {
          setSelectedCurriculumId(idx);
          setArchiveModal(true);
        }}
        onDuplicate={() => {
          showToast({
            message: "Curriculum Duplicated",
            description: "The curriculum has been successfully duplicated.",
            severity: "success",
            duration: 3000,
          });
        }}
        onDelete={() => {
          setSelectedCurriculumId(idx);
          setDeleteModal(true);
        }}
      />
    );
  };

  const rows = filteredCurriculum.map((owner, idx) => ({
    0: owner.name,
    1: owner.classes,
    2: owner.subject,
    3: owner.phone,
    4: owner.address,
    5: getStatusBadge(owner.status),
    6: renderRowActions(idx),
  }));

  const paginatedData = rows.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);
  const totalItems = filteredCurriculum.length;

  return (
    <Box className="h-full space-y-6">
      <Box className="grid grid-cols-3 gap-4">
        <InsightCard name="Total Curriculum" value={curriculum.length} />
        <InsightCard
          name="Active Curriculum"
          value={curriculum.filter((c) => c.status.toLowerCase() === "active").length}
        />
        <InsightCard name="Subjects" value={curriculum.reduce((acc) => acc + 1, 0)} />
      </Box>

      {/* <Box className="flex items-center justify-between">
        <Box className="flex gap-2">
          <Button
            className="!rounded-lg !px-8"
            startIcon={<PlusIcon />}
            onClick={() => router.push(DashboardRoutes.createCurriculum)}
          >
            Add Curriculum
          </Button>
        </Box>
        <CWPopover
          buttonProps={{
            className:
              "flex gap-2 items-center !rounded-lg !border !border-[#D0D5DD] !text-[#022F2F] !bg-transparent !px-4",
          }}
          actionComponent={
            <Box className="flex gap-2 items-center">

              <span className="text-sm">{selectedClassroom || "Filter by Classroom"}</span>
            </Box>
          }
          handlePopoverClose={() => setFilterOpen(false)}
        >
          <Box className="flex flex-col gap-2 min-w-[200px] p-2">
            <button
              className={`text-left px-3 py-2 rounded hover:bg-slate-100 text-sm ${
                selectedClassroom === null ? "bg-slate-100 font-medium" : ""
              }`}
              onClick={() => {
                setSelectedClassroom(null);
                setFilterOpen(false);
              }}
            >
              All Classrooms
            </button>
            {classrooms.map((classroom) => (
              <button
                key={classroom}
                className={`text-left px-3 py-2 rounded hover:bg-slate-100 text-sm ${
                  selectedClassroom === classroom ? "bg-slate-100 font-medium" : ""
                }`}
                onClick={() => {
                  setSelectedClassroom(classroom);
                  setFilterOpen(false);
                }}
              >
                {classroom}
              </button>
            ))}
          </Box>
        </CWPopover>
      </Box> */}

      <Box className="flex-1">
        <Table
          headers={headers}
          tableData={paginatedData}
          isCollapse
          centeredHeaderIndex={[1, 3, 4, 5]}
          rightAlignedIndex={[6]}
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
      </Box>

      {/* Archive confirmation modal */}
      <ConfirmModal
        open={archiveModal}
        onClose={() => setArchiveModal(false)}
        onConfirm={() => {
          setArchiveModal(false);
          showToast({
            message: "Curriculum Archived",
            description: "The curriculum has been successfully archived.",
            severity: "success",
            duration: 3000,
          });
        }}
        icon={<TrashIcon />}
        title="Archive Curriculum?"
        description="You can restore this curriculum anytime from the archived section."
        confirmLabel="Archive"
        cancelLabel="Cancel"
      />

      {/* Delete confirmation modal */}
      <ConfirmModal
        open={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={() => {
          setDeleteModal(false);
          showToast({
            message: "Curriculum Deleted",
            description: "The curriculum has been successfully deleted.",
            severity: "success",
            duration: 3000,
          });
        }}
        icon={<TrashIcon />}
        title="Delete Curriculum?"
        description="This action cannot be undone. Once deleted, all related data will be permanently removed."
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </Box>
  );
}
