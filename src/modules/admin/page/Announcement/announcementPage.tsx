"use client";

import { Table } from "@/modules/shared/component/Table";
import { useState } from "react";
import { Box } from "@mui/material";
import { useRouter } from "next/navigation";
import { PaginationControls } from "@/modules/shared/component/Pagination";
import AnnouncementRowActions from "@/modules/admin/component/AnnouncementRowActions";
import { showToast } from "@/modules/shared/component/Toast";
import ConfirmModal from "@/components/ConfirmModal/confirmModal";
import TrashIcon from "@/modules/shared/assets/svgs/trashicon.svg";

interface Announcement {
  id: number;
  title: string;
  createdBy: string;
  datePublished: string;
  views: string;
  status: "published" | "archived" | "draft";
}

const announcementData: Announcement[] = [
  {
    id: 1,
    title: "PTA Meeting – May 2025",
    createdBy: "Mr. Abdi Hassan",
    datePublished: "12 May, 2025",
    views: "200 views",
    status: "published",
  },
  {
    id: 2,
    title: "Mid-Term Break Announcement",
    createdBy: "Ms. Nia Mwanga",
    datePublished: "12 May, 2025",
    views: "200 views",
    status: "archived",
  },
  {
    id: 3,
    title: "New School Rules Update",
    createdBy: "Mr. Juma Chibale",
    datePublished: "12 May, 2025",
    views: "200 views",
    status: "draft",
  },
  {
    id: 4,
    title: "Weekly Homework Reminder",
    createdBy: "Ms. Leila Khamis",
    datePublished: "12 May, 2025",
    views: "200 views",
    status: "published",
  },
  {
    id: 5,
    title: "School Fees Reminder",
    createdBy: "Mr. Tunde Ogunleye",
    datePublished: "12 May, 2025",
    views: "200 views",
    status: "archived",
  },
  {
    id: 6,
    title: "Cultural Day Schedule",
    createdBy: "Ms. Ayo Adebayo",
    datePublished: "12 May, 2025",
    views: "200 views",
    status: "draft",
  },
  {
    id: 7,
    title: "Inter-House Sports Update",
    createdBy: "Mr. Sefu Karanja",
    datePublished: "12 May, 2025",
    views: "200 views",
    status: "draft",
  },
];

const headers = ["Title", "Created by", "Date Published", "Views", "Status", "Action"];

export function AnnouncementsPage() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [deleteModal, setDeleteModal] = useState(false);
  const [archiveModal, setArchiveModal] = useState(false);
  const [selectedAnnouncementId, setSelectedAnnouncementId] = useState<number | null>(null);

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

  const getStatusBadge = (status: string) => {
    const base = "px-4 py-[3px] text-xs font-medium rounded-full text-center";
    switch (status.toLowerCase()) {
      case "published":
        return <span className={`${base} bg-green-100 text-green-700`}>Published</span>;
      case "archived":
        return <span className={`${base} bg-blue-100 text-blue-600`}>Archived</span>;
      case "draft":
        return <span className={`${base} bg-red-100 text-red-600`}>Draft</span>;
      default:
        return status;
    }
  };

  const renderRowActions = (announcement: Announcement) => {
    return (
      <AnnouncementRowActions
        status={announcement.status}
        onView={() => {
          showToast({
            message: "Viewing announcement",
            description: `Opening ${announcement.title}`,
            severity: "info",
            duration: 2000,
          });
        }}
        onEdit={() => {
          router.push(`/admin/communication/announcement/${announcement.id}/edit`);
        }}
        onPublish={() => {
          showToast({
            message: "Announcement Published",
            description: "The announcement has been successfully published.",
            severity: "success",
            duration: 3000,
          });
        }}
        onRestore={() => {
          showToast({
            message: "Announcement Restored",
            description: "The announcement has been successfully restored.",
            severity: "success",
            duration: 3000,
          });
        }}
        onArchive={() => {
          setSelectedAnnouncementId(announcement.id);
          setArchiveModal(true);
        }}
        onDelete={() => {
          setSelectedAnnouncementId(announcement.id);
          setDeleteModal(true);
        }}
      />
    );
  };

  const rows = announcementData.map((announcement) => ({
    0: announcement.title,
    1: announcement.createdBy,
    2: announcement.datePublished,
    3: announcement.views,
    4: getStatusBadge(announcement.status),
    5: renderRowActions(announcement),
  }));

  const paginatedData = rows.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);
  const totalItems = announcementData.length;

  return (
    <Box className="h-full space-y-6">
      <Box className="flex-1">
        <Table
          headers={headers}
          tableData={paginatedData}
          isCollapse
          centeredHeaderIndex={[1, 2, 3, 4]}
          rightAlignedIndex={[5]}
        />

        <Box className="flex justify-between items-center pt-4">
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
            message: "Announcement Archived",
            description: "The announcement has been successfully archived.",
            severity: "success",
            duration: 3000,
          });
        }}
        icon={<TrashIcon />}
        title="Archive Announcement?"
        description="You can restore this announcement anytime from the archived section."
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
            message: "Announcement Deleted",
            description: "The announcement has been successfully deleted.",
            severity: "success",
            duration: 3000,
          });
        }}
        icon={<TrashIcon />}
        title="Delete Announcement?"
        description="This action cannot be undone. Once deleted, all related data will be permanently removed."
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </Box>
  );
}
