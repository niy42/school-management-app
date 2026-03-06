"use client";

import { Table } from "@/modules/shared/component/Table";
import { PaginationControls } from "@/modules/shared/component/Pagination";
import { InsightCard } from "@/components/InsightCard";
import { Box, IconButton } from "@mui/material";
import ListIcon from "@/modules/shared/assets/svgs/list-icon.svg";
import PlusIcon from "@/modules/shared/assets/svgs/plus-icon.svg";
import GridIcon from "@/modules/shared/assets/svgs/grid-icon.svg";
import MoreIcon from "@/modules/shared/assets/svgs/more.svg";

const submissions = [
  {
    id: "#1",
    child: "Emma Johnson",
    parents: "Sarah & Mike Johnson",
    type: "Application",
    date: "19/12/2024",
    status: "Pending",
  },
  {
    id: "#2",
    child: "Liam Smith",
    parents: "Jessica Smith",
    type: "Application",
    date: "19/12/2024",
    status: "Pending",
  },
  {
    id: "#3",
    child: "Olivia Williams",
    parents: "David & Lisa Williams",
    type: "Application",
    date: "19/12/2024",
    status: "Pending",
  },
  {
    id: "#4",
    child: "Noah Brown",
    parents: "Michael & Amanda",
    type: "Application",
    date: "19/12/2024",
    status: "Pending",
  },
  {
    id: "#5",
    child: "Sophie Davis",
    parents: "Jennifer Davis",
    type: "Application",
    date: "19/12/2024",
    status: "Pending",
  },
];

export function FormSubmissionsPage() {
  return (
    <div className="h-full p-3 space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <InsightCard name="Completed" value={4} />
        <InsightCard name="Pending" value={54} />
        <InsightCard name="Observations" value={65} />
      </div>

      <div className="bg-white rounded-2xl overflow-hidden px-4 py-4 flex-1">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="!text-lg !font-medium">Form Submissions</h2>

          <div className="flex items-center gap-4">
            <Box className="flex items-center gap-1">
              <IconButton className="!bg-[#FEB92B]">
                <ListIcon />
              </IconButton>
              <IconButton className="!bg-[#FEB92B]">
                <GridIcon />
              </IconButton>
              <IconButton className="!bg-[#FEB92B]">
                <PlusIcon />
              </IconButton>
            </Box>
          </div>
        </div>

        <Table
          headers={["Submission", "Child", "Parent(s)", "Form Type", "Date", "Status", "Action"]}
          tableData={submissions.map((s) => ({
            Submission: s.id,
            Child: s.child,
            "Parent(s)": s.parents,
            "Form Type": s.type,
            Date: s.date,
            Status: s.status,
            Action: <MoreIcon />,
          }))}
        />

        <div className="flex justify-center pt-4">
          {/* <PaginationControls
            currentPage={1}
            totalPages={17}
            onPageChange={(page: number) =>
              console.log("Page changed:", page)
            }
          /> */}
        </div>
      </div>
    </div>
  );
}
