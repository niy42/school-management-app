'use client';

import AttendanceTrendChart from '@/components/Charts/AttendanceTrendChart/AttendanceTrendChart';
import { InsightCard } from '@/components/InsightCard';
// import Pagination from '@/components/Pagination/Pagination';
import { Box } from '@mui/material';
import { useAttendanceReports } from './hooks/useAttendanceReports';
import { attendanceTrendData } from './AttendanceReports.constants';
import { AttendanceBarChart } from '@/components/AttendanceBarChart';
import { AttendanceStatusChart } from '@/components/AttendanceStatusChart';

export const AttendanceReports = () => {
  const {} = useAttendanceReports();

  return (
    <Box className="p-2 space-y-6 flex flex-col h-full">
      <div className="grid grid-cols-4 gap-4">
        <InsightCard name="Overall Attendance Rate" value="91.2%" />
        <InsightCard name="Most Present Class" value="Grade 3" />
        <InsightCard name="Highest Absentee Class" value="Grade 1" />
        <InsightCard name="Lateness Rate" value="8.2%" />
      </div>

      <div>
        <AttendanceTrendChart data={attendanceTrendData} />
      </div>
      <div>
        <AttendanceBarChart  />
      </div>
      <div>
        <AttendanceStatusChart  />
      </div>
    </Box>
  );
};
