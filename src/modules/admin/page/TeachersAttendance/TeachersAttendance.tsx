import { InsightCard } from "@/components/InsightCard";
import { Box, IconButton, Typography } from "@mui/material";
import ListIcon from "@/modules/shared/assets/svgs/list-icon.svg";
import GridIcon from "@/modules/shared/assets/svgs/grid-icon.svg";
import { Table } from "@/modules/shared/component/Table";
import { attendanceTableHeader } from "./TeachersAttendance.constants";

export const TeachersAttendance = () => {
  return (
    <Box className="flex flex-col gap-4 h-full">
      <Box className="flex gap-4">
        <InsightCard name="Parent" value={4} />
        <InsightCard name="Absent" value={52} />
        <InsightCard name="Late Arrivals" value={41} />
        <InsightCard name="Early Pickups" value={7} />
      </Box>

      <Box className="bg-white rounded-md px-3 py-4">
        <Box className="flex justify-between items-center">
          <Typography className="!text-lg !font-medium">Attendance Reports</Typography>

          <Box className="flex items-center gap-1">
            <IconButton className="!bg-[#F7F8FA]">
              <ListIcon />
            </IconButton>
            <IconButton className="!bg-[#F7F8FA]">
              <GridIcon />
            </IconButton>
          </Box>
        </Box>

        <Box className="mt-4">
          <Table headers={attendanceTableHeader} />
        </Box>
      </Box>
    </Box>
  );
};
