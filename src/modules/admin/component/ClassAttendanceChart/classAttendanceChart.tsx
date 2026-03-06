/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Box, Typography } from "@mui/material";
import classNames from "classnames";
import React, { FC, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
// import { CustomDropdown } from "../CustomDropdown";
import { chartOption, chartOptions, data, GradeOptions, gradeOptions } from "@/constants";
import ExpandMoreIcon from "@/modules/shared/assets/svgs/downIcon.svg";
// import { Dropdown } from "../Dropdown";
import { CWPopover } from "../../../shared/component/Popover";
// import Image from "next/image";

interface ClassAttendanceChartProps {
  className?: string;
}

interface DayData {
  present: number;
  absent: number;
}
interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string; color: string; payload?: DayData }>;
}
interface payload {
  value: number;
  dataKey: string;
  color: string;
}

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload?.length) {
    const dayData = payload[0].payload as DayData;
    const total = dayData?.present + dayData?.absent;

    return (
      <div className="bg-white rounded-md shadow-md px-3 py-2 text-sm font-medium space-y-1">
        {payload.map((entry: payload) => {
          const percentage = ((entry.value / total) * 100).toFixed(0);
          // const label = entry.dataKey === "present" ? "Present" : "Absent";

          return (
            <div
              key={entry.dataKey}
              className="flex items-center gap-2"
              // style={{ color: entry.color }}
            >
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ backgroundColor: entry.color }}
              />
              {percentage}%
            </div>
          );
        })}
      </div>
    );
  }
  return null;
};

export const ClassAttendanceChart: FC<ClassAttendanceChartProps> = ({ className }) => {
  const [value, setValue] = React.useState<string | number>(chartOptions?.[0].value);
  const [grade, setGrade] = React.useState<string | number>(GradeOptions?.[0].value);
  const handleValueChange = (newValue: string | number) => setValue(newValue);
  const handleGradeChange = (newValue: string | number) => setGrade(newValue);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [filters, setFilters] = useState(
    gradeOptions.map((filter: string, index: number) => ({
      isActive: index === 0,
      filter,
    })),
  );
  const [chartFilters, setChartFilters] = useState(
    chartOption.map((filter: string, index: number) => ({
      isActive: index === 0,
      filter,
    })),
  );

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleFilterChange = (selectedFilter: string) => {
    const updatedFilters = filters.map((filter: { filter: string }) => ({
      ...filter,
      isActive: filter.filter === selectedFilter,
    }));
    setFilters(() => updatedFilters);
  };
  const handleChartFilterChange = (selectedFilter: string) => {
    const updatedFilters = chartFilters.map((filter: { filter: string }) => ({
      ...filter,
      isActive: filter.filter === selectedFilter,
    }));
    setChartFilters(() => updatedFilters);
  };

  return (
    <Box
      className={classNames(
        "bg-white py-3 px-4 h-full rounded-xl border border-brandColor-active/20 space-y-3",
        className,
      )}
    >
      <Box className="flex items-center  justify-between">
        <Typography className="!text-base !text-text-primary !font-bold">Attendance</Typography>
        <Box className="flex gap-3">
          {/* <CustomDropdown
            value={value ?? chartOptions?.[0].value}
            className="!text-sm !font-medium !font- !border !border-[#F0F0F0]"
            options={chartOptions}
            onChange={handleValueChange}
            sx={{
              minWidth: 88,
              // backgroundColor: '#001F1F0D',
              height: 25,
              borderRadius: "4px",
              // '& .MuiOutlinedInput-notchedOutline': { border: 1 },
            }}
          /> */}

          <CWPopover
            actionComponent={
              <div className="!text-primary-text-dark flex flex-row  items-center justify-between gap-2">
                {filters?.find((filter: any) => filter.isActive)?.filter}{" "}
                <ExpandMoreIcon className="" />
              </div>
            }
            buttonProps={{
              className:
                "!font-medium py-3 !px-2.5 !rounded-xl !text-xs !flex !justify-b !font-medium !font- !border !max-w-sm  !border-[#F0F0F0] flex flex-row items-center gap-x-1 2xl:!text-base !text-sm !bg-transparent !text-primary-text-dark !border-outline-color !h-[35px] !max-h-[35px]",
              variant: "outlined",
            }}
          >
            <Box paddingY={1} className="flex flex-col gap-y-2 2xl:gap-y-3  !p-4 w-[100px]">
              {filters.map(({ filter }: { filter: string; isActive: boolean }, index: number) => (
                <button
                  className="!text-sm 2xl:!text-base p-1 flex flex-row gap-2 items-center cursor-pointer"
                  key={index}
                  onClick={() => handleFilterChange(filter)}
                >
                  {filter}
                </button>
              ))}
            </Box>
          </CWPopover>
          <CWPopover
            actionComponent={
              <div className="!text-primary-text-dark flex flex-row  items-center justify-between gap-2">
                {chartFilters?.find((filter: any) => filter.isActive)?.filter} <ExpandMoreIcon />
              </div>
            }
            buttonProps={{
              className:
                "!font-medium py-3 !px-2.5 !rounded-xl !text-xs !flex !justify-b !font-medium !font- !border !max-w-sm  !border-[#F0F0F0] flex flex-row items-center gap-x-1 2xl:!text-base !text-sm !bg-transparent !text-primary-text-dark !border-outline-color !h-[35px] !max-h-[35px]",
              variant: "outlined",
            }}
          >
            <Box paddingY={1} className="flex flex-col gap-y-2 2xl:gap-y-3  !p-4 w-[100px]">
              {chartFilters.map(
                ({ filter }: { filter: string; isActive: boolean }, index: number) => (
                  <button
                    className="!text-sm 2xl:!text-base p-1 flex flex-row gap-2 items-center cursor-pointer"
                    key={index}
                    onClick={() => handleChartFilterChange(filter)}
                  >
                    {filter}
                  </button>
                ),
              )}
            </Box>
          </CWPopover>
        </Box>
      </Box>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart
          data={data}
          barSize={15}
          barGap={8}
          barCategoryGap={"40%"}
          margin={{ top: 20, right: 20, left: 0, bottom: 10 }}
        >
          <CartesianGrid stroke="#ccc" strokeDasharray="2 2" vertical={false} horizontal={true} />

          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={({ x, y, payload }) => (
              <text
                x={x}
                y={y + 10}
                textAnchor="middle"
                className="!text-xs font-normal "
                // fill="var(--color-brandColor-active)"
              >
                {payload.value}
              </text>
            )}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            domain={[0, "dataMax"]}
            tick={({ x, y, payload }) => (
              <text
                x={x - 10}
                y={y + 4}
                textAnchor="end"
                className="!text-xs font-normal"
                // fill="var(--color-brandColor-active)"
              >
                {payload.value}
              </text>
            )}
          />

          <Tooltip content={<CustomTooltip />} cursor={{ fill: "transparent" }} />
          <Legend
            iconType="circle"
            iconSize={10}
            align="left"
            verticalAlign="top"
            wrapperStyle={{ top: 0 }}
            formatter={(value) => (
              <span
                style={{
                  color: "#000000",
                  // value === '#000000'
                  //   ? '#000000'
                  //   : 'var(--color-barchart-teal)'
                  fontSize: "0.75rem",
                  fontWeight: 400,
                }}
              >
                {value === "present" ? "Total Present" : "Total Absent"}
              </span>
            )}
          />

          <Bar dataKey="present" fill="var(--color-barchart-yellow)" radius={[7, 7, 7, 7]} />
          <Bar dataKey="absent" fill="var(--color-barchart-teal)" radius={[7, 7, 7, 7]} />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};
