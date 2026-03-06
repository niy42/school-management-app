import { Box, Typography } from "@mui/material";
import React from "react";

export const DashboardPermissionSetting = () => {
  return (
    <Box className="rounded-lg bg-white flex flex-col gap-5 p-4">
      <Box className="flex flex-col gap-1 border-b border-solid border-border-lightGray pb-4">
        <Typography className="font-bold! text-black!">Roles & Permission</Typography>
        <Typography className="text-xs! text-text-tertiary/70!">
          Choose your roles & permissions.
        </Typography>
      </Box>
    </Box>
  );
};
