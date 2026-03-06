"use client";

import React, { useState } from "react";
import { useDocument } from "./hook/useDocument";
import { Box, Typography } from "@mui/material";
import { Table } from "@/modules/shared/component/Table";
import { PaginationControls } from "@/modules/shared/component/Pagination/Pagination";
import { tableHeaders } from "./constants";
import ConfirmModal from "@/components/ConfirmModal/confirmModal";
import TrashIcon from "@/modules/shared/assets/svgs/trashicon.svg";
import Image from "next/image";

export default function DocumentsPage({ childId }: { childId: string }) {
  const { documentTable, showDeleteModal, setShowDeleteModal } = useDocument(childId);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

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
  const totalItems = documentTable.length;
  const handleDeleteConfirm = () => {
    setShowDeleteModal(false);
  };
  return (
    <Box className="bg-white w-full rounded-2xl p-6">
      <Box className="flex flex-col justify-between mb-6">
        <Typography className="!text-xl !font-bold text-primary-text-dark mb-0">
          Documents & Files
        </Typography>
        <Typography className="!text-sm !font-light text-[#888888] mb-0">
          Basic information about your child.
        </Typography>
      </Box>
      <Table
        headers={tableHeaders}
        tableData={documentTable}
        headerRowClassName="!bg-[#F9FAFB] !border-b !border-[#E4E7EC] !text-sm"
        headerCellClassName="!text-center !text-dark font-avenir !font-medium"
        bodyCellClassName="!text-secondary-text-gray !text-md !font-medium font-avenir !text-center align-middle !py-4"
        bodyRowClassName="border-b border-[#E4E7EC] last:border-0"
        tableContainerClassName="!border !border-[#E4E7EC] !rounded-lg !overflow-hidden !bg-white"
        isCollapse={true}
        isCondense={true}
        leftAlignedIndex={[0]}
      />
      <ConfirmModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        icon={<TrashIcon />}
        title="Are you sure you want to delete this?"
        description="This action cannot be undone. Once deleted, all related data will be permanently removed."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        // confirmClassName="px-5 w-48 py-2.5 rounded-full bg-red-600 text-white font-medium text-sm hover:bg-red-700 transition cursor-pointer"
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
      </Box>{" "}
    </Box>
  );
}
