/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Typography } from '@mui/material';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  YAxis,
  XAxis,
  Tooltip,
  ReferenceArea,
} from 'recharts';

interface DataPoint {
  month: string;
  value: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <Box className="bg-white rounded-xl shadow-md px-4 py-2">
        <Typography variant="body2" color="textSecondary">
          {label}
        </Typography>
        <Typography variant="subtitle2" fontWeight={600}>
          ${payload[0].value.toLocaleString('en-US')}
        </Typography>
      </Box>
    );
  }
  return null;
};

export default function EarningsChart({ data }: { data: DataPoint[] }) {
  return (
    <Box className="bg-white rounded-2xl py-4 basis-[65%] shadow-sm">
      <Typography className="!text-base !text-text-primary !font-semibold !mb-4 px-5">Earnings</Typography>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />

          {/* X Axis with months */}
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            padding={{ left: 30, right: 30 }}
            className="!text-xs"
          />

          {/* Y Axis with custom ticks */}
          <YAxis
            axisLine={false}
            tickLine={false}
            ticks={[500000, 750000, 1000000]}
            tickFormatter={(val) => `${val / 1000}K`}
            className="!text-xs"
          />

          {/* Highlighted background band */}
          <ReferenceArea x1="Aug" x2="Sep" strokeOpacity={0} fill="#e5e7eb" fillOpacity={0.4} />

          <Tooltip content={<CustomTooltip />} />

          <Line type="monotone" dataKey="value" stroke="#008080" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
}
