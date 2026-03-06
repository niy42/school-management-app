"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Box, Typography } from "@mui/material";

const data = [
  { name: "Excused", value: 10, color: "#4A3AFF" },
  { name: "Late", value: 20, color: "#FF7C80" },
  { name: "Absent", value: 25, color: "#FEB92B" },
  { name: "Present", value: 30, color: "#008080" },
];

export function AttendanceStatusChart() {
  return (
    <Box className="bg-white rounded-md shadow-md px-3 py-2">
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: 600,
          color: "#02273A",
          mb: 2,
        }}
      >
        Attendance Status Distribution
      </Typography>

      <Box sx={{ width: "100%", height: 300, position: "relative" }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={100}
              paddingAngle={4}
              dataKey="value"
              startAngle={90}
              endAngle={450}
              cornerRadius={5}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                borderColor: "#ccc",
                fontSize: 13,
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Custom Labels */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            pointerEvents: "none",
          }}
        >
          {/* Excused */}
          <Typography
            sx={{
              position: "absolute",
              top: "10%",
              left: "30%",
              fontSize: 20,
              color: "#4F46E5",
              fontWeight: 700,
            }}
          >
            10%
            <br />
            <Typography sx={{ fontSize: 13, color: "#02273A" }}>
              Excused
            </Typography>
          </Typography>

          {/* Present */}
          <Typography
            sx={{
              position: "absolute",
              top: "10%",
              right: "30%",
              fontSize: 20,
              color: "#00796B",
              fontWeight: 700,
              textAlign: "right",
            }}
          >
            30%
            <br />
            <Typography sx={{ fontSize: 13, color: "#02273A" }}>
              Present
            </Typography>
          </Typography>

          {/* Absent */}
          <Typography
            sx={{
              position: "absolute",
              bottom: "10%",
              right: "30%",
              fontSize: 20,
              color: "#F9B233",
              fontWeight: 700,
              textAlign: "right",
            }}
          >
            25%
            <br />
            <Typography sx={{ fontSize: 13, color: "#02273A" }}>
              Absent
            </Typography>
          </Typography>

          {/* Late */}
          <Typography
            sx={{
              position: "absolute",
              bottom: "10%",
              left: "30%",
              fontSize: 20,
              color: "#FF6B6B",
              fontWeight: 700,
            }}
          >
            20%
            <br />
            <Typography sx={{ fontSize: 13, color: "#02273A" }}>
              Late
            </Typography>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
