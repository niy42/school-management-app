"use client";

import { Button } from "@/modules/shared/component/Button";
import Textarea from "@/components/Textarea";
import { TextField } from "@/modules/shared/component/TextField";
import { Box, Typography } from "@mui/material";
import React from "react";
import UserIcon from "@/modules/shared/assets/svgs/userOutline.svg";
import UploadIcon from "@/modules/shared/assets/svgs/upload.svg";
import ClickIcon from "@/modules/shared/assets/svgs/clock-Icon.svg";
import { Dropdown } from "@/modules/shared/component/Dropdown";

export const DashboardProfileSetting = () => {
  return (
    <Box className="rounded-lg bg-white flex flex-col gap-3 p-4">
      <Box className="flex flex-col gap-1">
        <Typography className="font-bold! text-black!">Basic Information</Typography>
        <Typography className="text-xs! text-text-tertiary/70!">
          Update your school&apos;s public profile and details
        </Typography>
      </Box>
      <Box className="border-y border-solid border-border-lightGray flex flex-col gap-5 py-4">
        <Box className="flex flex-col gap-1 border-b border-solid border-border-lightGray pb-4">
          <Typography className="text-sm! font-medium!">School Logo</Typography>
          <Box className="flex flex-row gap-3 items-center">
            <Box className="bg-[#8B98B121] border-[#C3D0D9] border-solid border p-4 rounded-2xl flex items-center justify-center">
              <UserIcon />
            </Box>
            <Box className="flex flex-col gap-2">
              <button className="border-[#C3D0D9] border-solid border text-sm! w-fit py-1 px-6 rounded flex flex-row gap-1">
                <UploadIcon />
                Upload
              </button>
              <Typography className="text-[#022F2F]/80! text-xs!">
                Max 10 MB files are allowed
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box className="flex flex-row gap-3">
          <TextField
            label="School Name"
            placeholder="Enter school name"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
          />
          <TextField
            label="School Motto"
            placeholder="Enter school motto"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
          />
        </Box>
        <Box className="flex flex-row gap-3">
          <TextField
            label="Address"
            placeholder="Enter school address"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
          />
          <Dropdown
            options={[]}
            isForm
            textFieldProps={{
              label: "Country",
              placeholder: "Nigeria",
              labelOnTop: true,
            }}
          />
        </Box>
        <Box className="flex flex-row gap-3">
          <TextField
            label="Resumption Time"
            placeholder="--:-- --"
            labelOnTop
            endIcon={<ClickIcon />}
          />
          <TextField
            label="Closing Time"
            placeholder="--:-- --"
            labelOnTop
            endIcon={<ClickIcon />}
          />
        </Box>
        <Box className="flex flex-row gap-3">
          <TextField
            label="Timezone"
            placeholder="Enter timezone"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
          />
          <Dropdown
            options={[]}
            isForm
            textFieldProps={{
              label: "School Type",
              placeholder: "Select school type",
              labelOnTop: true,
            }}
          />
        </Box>
        <Textarea label="Description" placeholder="Enter brief description...." />
      </Box>
      <Box className="flex flex-col gap-4">
        <Box className="flex flex-col gap-1 border-b border-solid border-border-lightGray pb-4">
          <Typography className="font-bold! text-[#022F2F]! ">Contact Details</Typography>
          <Typography className="text-xs! text-text-tertiary/70!">
            How parents and prospects can get in touch
          </Typography>
        </Box>
        <Box className="flex flex-row gap-3">
          <TextField
            label="Phone number"
            placeholder="Enter phone number"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
          />
          <TextField
            label="Email Address"
            placeholder="Enter email address"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
          />
        </Box>
        <Box className="flex flex-row gap-3">
          <TextField
            label="X (Twitter)"
            placeholder="Enter X handle"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
          />
          <TextField
            label="Instagram"
            placeholder="Enter instagram handle"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
          />
        </Box>
        <Box className="flex flex-row gap-3">
          <TextField
            label="Facebook"
            placeholder="Enter facebook handle"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
          />
          <TextField
            label="Tiktok"
            placeholder="Enter tiktok handle"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
          />
        </Box>
      </Box>
      <Box className="flex flex-row gap-3 justify-end">
        <Button
          variant="outlined"
          className="rounded-lg! bg-transparent border border-solid border-border-input! text-[#022F2F]/80! px-6"
        >
          Cancel
        </Button>
        <Button className="rounded-lg!">Save Changes</Button>
      </Box>
    </Box>
  );
};
