import { TextField } from "@/modules/shared/component/TextField";
import { Box, Typography } from "@mui/material";
import React from "react";

export const DashboardSecuritySetting = () => {
  return (
    <Box className="rounded-lg bg-white flex flex-col gap-5 p-4">
      <Box className="border border-solid border-[#D98808] bg-[#FF9C0012] py-4 px-3 rounded-xl flex flex-col gap-3">
        <Typography className="text-[#D98808] font-medium! text-sm!">
          Password requirements
        </Typography>
        <Box className="flex flex-col gap-1">
          <Box className="flex flex-row gap-2 items-center">
            <span className="rounded-full w-1.5 h-1.5 bg-[#D98808]" />
            <Typography className="text-[#D98808] text-sm!">Minimum 22 characters</Typography>
          </Box>
          <Box className="flex flex-row gap-2 items-center">
            <span className="rounded-full w-1.5 h-1.5 bg-[#D98808]" />
            <Typography className="text-[#D98808] text-sm!">
              Mix of uppercase and lowercase letters
            </Typography>
          </Box>
          <Box className="flex flex-row gap-2 items-center">
            <span className="rounded-full w-1.5 h-1.5 bg-[#D98808]" />
            <Typography className="text-[#D98808] text-sm!">
              Include numbers and special characters (@!#$%^&*)
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box className="flex flex-col gap-3">
        <TextField
          label="Current password"
          placeholder="Enter current password"
          labelOnTop
          labelClassName="!text-sm !font-medium !text-input-gray"
          inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
          type="password"
        />
        <Box className="flex flex-row gap-3">
          <TextField
            label="New password"
            placeholder="Enter new password"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
            type="password"
          />
          <TextField
            label="Confirm password"
            placeholder="Enter new password"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
            type="password"
          />
        </Box>
      </Box>
    </Box>
  );
};
