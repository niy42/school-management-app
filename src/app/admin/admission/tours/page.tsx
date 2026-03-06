"use client";

import React, { useState } from "react";
import { Box } from "@mui/material";
import { Table } from "@/modules/shared/component/Table";
import { PaginationControls } from "@/modules/shared/component/Pagination";
import OwnerRowActions from "@/modules/admin/component/OwnerRowActions/ownerRowActions";

const headers = ["Name", "Type", "Date Created", "Status"];

const sample = [
  { name: "Admission Application Form", type: "Form", date: "17 May, 2025", status: "Published" },
  { name: "Campus Tour", type: "Tour", date: "17 May, 2025", status: "Not Published" },
  { name: "Campus Tour", type: "Tour", date: "17 May, 2025", status: "Published" },
  { name: "Admission Application Form", type: "Form", date: "17 May, 2025", status: "Published" },
  { name: "Campus Tour", type: "Tour", date: "17 May, 2025", status: "Not Published" },
  { name: "Campus Tour", type: "Tour", date: "17 May, 2025", status: "Published" },
  { name: "Admission Application Form", type: "Form", date: "17 May, 2025", status: "Published" },
  { name: "Campus Tour", type: "Tour", date: "17 May, 2025", status: "Not Published" },
  { name: "Campus Tour", type: "Tour", date: "17 May, 2025", status: "Published" },
];

function getStatusBadge(status: string) {
  const base = "px-4 py-[3px] text-xs font-medium rounded-full text-center";
  if (status.toLowerCase().includes("not"))
    return <span className={`${base} bg-red-100 text-red-600`}>Not Published</span>;
  return <span className={`${base}  bg-yellow-100 text-yellow-700`}>Published</span>;
}

export default function Page() {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const rows = sample.map((s) => ({
    0: s.name,
    1: s.type,
    2: s.date,
    3: getStatusBadge(s.status),
    // 4: (
    // 	<OwnerRowActions
    // 		onView={() => console.log("view", s)}
    // 		onEdit={() => console.log("edit", s)}
    // 		onDelete={() => console.log("delete", s)}
    // 	/>
    // ),
  }));

  const paginated = rows.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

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

  return (
    <Box className="space-y-6">
      <div>
        <Table
          headers={headers}
          tableData={paginated}
          centeredHeaderIndex={[1, 2, 3, 4]}
          rightAlignedIndex={[4]}
          isCollapse
        />

        <div className="flex justify-center pt-4">
          <PaginationControls
            currentPage={currentPage}
            rowsPerPage={rowsPerPage}
            totalItems={rows.length}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </Box>
  );
}
