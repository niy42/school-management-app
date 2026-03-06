"use client";

import React, { useState } from "react";
import { Box } from "@mui/material";
import { Table } from "@/modules/shared/component/Table";
import { PaginationControls } from "@/modules/shared/component/Pagination";
import OwnerRowActions from "@/modules/admin/component/OwnerRowActions/ownerRowActions";
import { showToast } from "@/modules/shared/component/Toast";
import { sample } from "./dummyData";
import { headers } from "./dummyData";

function getStatusBadge(status: string) {
  const base = "px-4 py-[3px] text-xs font-medium rounded-full text-center";
  switch (status.toLowerCase()) {
    case "accepted":
      return <span className={`${base} bg-success-green/15 text-success-green`}>Accepted</span>;
    case "tour booked":
      return <span className={`${base} bg-yellow-100 text-yellow-700`}>Tour booked</span>;
    case "submitted":
      return <span className={`${base} bg-[#F0EBFF] text-[#5B40FF]`}>Submitted</span>;
    case "offer sent":
      return <span className={`${base} bg-gray-100 text-gray-600`}>Offer sent</span>;
    default:
      return <span className={base}>{status}</span>;
  }
}

const Page = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(7);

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

  const renderRowActions = (idx: number) => {
    return (
      <OwnerRowActions
        onView={() => console.log("view", idx)}
        onEdit={() => console.log("edit", idx)}
        onDelete={() => {
          showToast({ message: "Lead deleted", severity: "success", duration: 3000 });
        }}
        status={sample[idx].status}
        onAccept={() =>
          showToast({ message: "Lead accepted", severity: "success", duration: 3000 })
        }
        onReschedule={() =>
          showToast({ message: "Reschedule requested", severity: "info", duration: 3000 })
        }
        onCancel={() =>
          showToast({ message: "Lead cancelled", severity: "warning", duration: 3000 })
        }
      />
    );
  };

  const rows = sample.map((s, idx) => ({
    0: s.child,
    1: s.parents,
    2: s.class,
    3: s.date,
    4: getStatusBadge(s.status),
    5: s.source,
    6: renderRowActions(idx),
  }));

  const paginated = rows.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  return (
    <Box className="space-y-6">
      <div>
        <Table
          headers={headers}
          tableData={paginated}
          centeredHeaderIndex={[2, 3, 4, 5]}
          rightAlignedIndex={[6]}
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
};

export default Page;
