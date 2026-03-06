"use client";

import { Box, Typography } from "@mui/material";
import classNames from "classnames";
import { FC } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import ManWoman from "@/modules/shared/assets/svgs/man-woman.svg";

interface ClassStatsChartProps {
  className?: string;
}

const totalBoys = 29300;
const totalGirls = 40270;
const total = totalBoys + totalGirls;

export const ClassStatsChart: FC<ClassStatsChartProps> = ({ className }) => {
  // Data for boys (outer)
  const boysPercentage = (totalBoys / total) * 100;
  const girlsPercentage = (totalGirls / total) * 100;

  return (
    <Box
      className={classNames(
        "bg-white py-3 px-4 h-full rounded-xl border border-brandColor-active/20 flex flex-col justify-between",
        className,
      )}
    >
      <Typography className="!text-base !text-text-primary !font-semibold">Students</Typography>

      <Box className="flex justify-center items-center relative h-60">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            {/* Outer ring - full gray background */}
            <Pie
              data={[{ value: 100 }]}
              dataKey="value"
              innerRadius="78%"
              outerRadius="95%"
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              <Cell fill="#F7F8FA" />
            </Pie>

            {/* Outer ring - boys progress arc */}
            <Pie
              data={[{ value: boysPercentage }]}
              dataKey="value"
              innerRadius="78%"
              outerRadius="95%"
              startAngle={260}
              endAngle={70}
              stroke="none"
              cornerRadius={50} // rounded end
            >
              <Cell fill="var(--color-barchart-teal)" />
            </Pie>

            {/* Inner ring - full gray background */}
            <Pie
              data={[{ value: 100 }]}
              dataKey="value"
              innerRadius="54%"
              outerRadius="70%"
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              <Cell fill="#F7F8FA" />
            </Pie>

            {/* Inner ring - girls progress arc */}
            <Pie
              data={[{ value: girlsPercentage }]}
              dataKey="value"
              innerRadius="54%"
              outerRadius="70%"
              startAngle={90}
              endAngle={-90}
              stroke="none"
              cornerRadius={50}
            >
              <Cell fill="var(--color-barchart-yellow)" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center icons */}
        <Box className="absolute flex flex-row items-center justify-center space-x-3">
          <ManWoman />
        </Box>
      </Box>

      {/* Legend */}
      <Box className="flex justify-between mt-2 px-4">
        <Box className="flex flex-col items-start space-y-2">
          <div className="h-4 w-4 rounded-full bg-[var(--color-barchart-teal)]" />
          <Typography className="!text-primary-dark !font-semibold !text-xl">
            {totalBoys.toLocaleString()}
          </Typography>
          <Typography className="!text-base ">Boys ({boysPercentage.toFixed(0)}%)</Typography>
        </Box>
        <Box className="flex flex-col items-start space-y-2">
          <div className="h-4 w-4 rounded-full bg-[var(--color-barchart-yellow)]" />
          <Typography className="!text-primary-dark !font-semibold !text-xl">
            {totalGirls.toLocaleString()}
          </Typography>
          <Typography className="!text-base ">Girls ({girlsPercentage.toFixed(0)}%)</Typography>
        </Box>
      </Box>
    </Box>
  );
};
