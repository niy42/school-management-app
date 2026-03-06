"use client";

import type React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/modules/shared/component/Button";
import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";
import Image from "next/image";
import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import { Dropdown } from "@/modules/shared/component/Dropdown";
import { CWTextArea } from "@/modules/shared/component/FormFields/CWTextArea";
import { useClassroomEdit } from "./hooks/useClassroomEdit";
import { ageOptions, staffOptions } from "./classroomOptions";
import { assignedStaff } from "../ManageCurriculum/manageCurriculum.constants";

export const ClassroomEdit: React.FC = () => {
  const router = useRouter();
  const { classId } = useParams<{ classId: string }>();
  const { control, classroom, handleSubmit } = useClassroomEdit(classId as string);

  if (!classroom) {
    return <div className="p-5">Classroom not found</div>;
  }

  return (
    <Box className="h-full p-5 space-y-6">
      <Box className="flex items-center justify-between">
        <Box className="flex items-center gap-2">
          <IconButton
            className="rounded-full !border !border-brandColor-active/20"
            onClick={() => router.back()}
          >
            <Image src={LeftIcon || "/placeholder.svg"} alt="back" width={20} height={20} />
          </IconButton>
          <Typography className="!text-xl !font-semibold">Edit Classroom</Typography>
        </Box>
        <Button className="!rounded-lg !px-8" onClick={handleSubmit}>
          Save
        </Button>
      </Box>

      <Box className="bg-white rounded-2xl border !border-border-table p-6 space-y-5 max-w-8xl">
        <Box className="flex flex-col gap-2">
          <CWTextField
            control={control}
            name="name"
            label="Classroom Name"
            placeholder="Enter class room name"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray"
            className="w-full"
          />
        </Box>
        <Box className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <Box className="flex flex-col gap-2">
            <Dropdown
              options={ageOptions}
              isForm
              // onChangeValue={(value) => setMinAge(value as string)}
              textFieldProps={{
                label: "Minimum Age",
                labelClassName: "!text-sm !font-medium !text-input-gray",
                placeholder: "Select minimum age",
                inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                labelOnTop: true,
                className: "!w-full",
              }}
              dialogBodyClassName="!p-2 !overflow-hidden"
            />
          </Box>
          <Box className="flex flex-col gap-2">
            <Dropdown
              options={ageOptions}
              isForm
              // onChangeValue={(value) => setMaxAge(value as string)}
              textFieldProps={{
                label: "Maximum Age",
                labelClassName: "!text-sm !font-medium !text-input-gray",
                placeholder: "Select maximum age",
                inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                labelOnTop: true,
                className: "!w-full",
              }}
              dialogBodyClassName="!p-2 !overflow-hidden"
            />
          </Box>
          <CWTextField
            control={control}
            name="maxCapacity"
            label="Maximum Capacity"
            placeholder="Enter maximum capacity"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray"
            className="w-full"
          />
        </Box>

        <Box className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <Box className="flex flex-col gap-2">
            <Dropdown
              options={staffOptions}
              isForm
              value={assignedStaff}
              // onChangeValue={(value) => setAssignedStaff(value as string)}
              textFieldProps={{
                label: "Assigned Staff(Select more than 1 staff)",
                labelClassName: "!text-sm !font-medium !text-input-gray",
                placeholder: "Select assigned staff",
                inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                labelOnTop: true,
                className: "!w-full",
              }}
              dialogBodyClassName="!p-2 !overflow-hidden"
            />
          </Box>
          <CWTextField
            control={control}
            name="tuitionFee"
            label="Tuition Fee"
            placeholder="Enter tuition fee"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray"
            className="w-full"
          />
        </Box>
        <Box className="flex flex-col gap-2">
          <CWTextArea
            control={control}
            name="note"
            label="Note"
            placeholder="Enter brief description..."
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-xs !px-3.5 !pt-2 !pb-4 !text-input-gray placeholder:!text-input-gra"
            className="w-full"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default ClassroomEdit;
