"use client";

import { InsightCard } from "@/components/InsightCard";
import { Box, ButtonBase, IconButton } from "@mui/material";
import GridIcon from "@/modules/shared/assets/svgs/grid-icon.svg";
import PlusIcon from "@/modules/shared/assets/svgs/plus-icon.svg";
import ListIcon from "@/modules/shared/assets/svgs/list-icon.svg";
// import Pagination from '@/components/Pagination/Pagination';
import ActionDropdown from "@/modules/shared/component/ActionDropdown/ActionDropdown";
import { Table } from "@/modules/shared/component/Table";

export const TuitionPlans = () => {
  return (
    <div className="h-full flex flex-col p-3 space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <InsightCard name="Total Staff" value={4} />
        <InsightCard name="Currently Present" value={54} />
        <InsightCard name="Lead Teachers" value={65} />
        <InsightCard name="Assistant Teachers" value={7} />
      </div>

      <div className="bg-white rounded-2xl overflow-hidden px-4 py-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="!text-lg !font-medium">Tuition Plans</h2>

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

        <div className="flex-1">
          <Table
            headers={[
              "Plan Name",
              "Billing Cycle",
              "Amount",
              "Applicable Classes",
              "Status",
              "Action",
            ]}
            tableData={[1, 2].map((_, index) => [
              <Box key={index}>Pre-K Monthly Plan</Box>,
              <Box key={index}>
                <ButtonBase className="!rounded-full !px-4 !py-1 !text-xs !font-light !bg-[#e5e9e9]">
                  Monthly
                </ButtonBase>
              </Box>,
              <Box key={index}>$800</Box>,
              <Box key={index}>Pre-K, A, Pre-K, B</Box>,
              <Box key={index}>
                <ButtonBase className="!rounded-full !px-4 !py-1 !text-xs !font-light !bg-[#e5e9e9]">
                  Active
                </ButtonBase>
              </Box>,
              <Box key={index}>
                <ActionDropdown options={[]} />
              </Box>,
            ])}
          />
        </div>

        <div className="flex justify-center pt-4">
          {/* <Pagination
            currentPage={2}
            totalPages={17}
            onPageChange={(page: number) => console.log('Page changed:', page)}
          /> */}
        </div>
      </div>
    </div>
  );
};
