"use client";

import { Box, Typography } from "@mui/material";
import { Button } from "@/modules/shared/component/Button";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { ButtonIcon } from "@/modules/shared/component/ButtonIcon";
import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import { CWTextArea } from "@/modules/shared/component/FormFields/CWTextArea";
import { Dropdown } from "@/modules/shared/component/Dropdown";
import { ageOptions, staffOptions } from "./classroomOptions";
import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";
import Image from "next/image";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { showToast } from "@/modules/shared/component/Toast";

export default function AddClassroomPage() {
  const router = useRouter();
  const { control, handleSubmit, getValues } = useForm();
  const [minAge, setMinAge] = useState("");
  const [maxAge, setMaxAge] = useState("");
  const [assignedStaff, setAssignedStaff] = useState("");

  const onSave = handleSubmit((data) => {
    // TODO: Integrate with API to create classroom
    const payload = getValues();
    // TODO: integrate with API when available
    console.log("Add Child payload", payload);
    showToast({
      message: "Class added successfully.",
      description: "You’ve successfully added a classroom to the school record.",
      severity: "success",
      duration: 5000,
    });
    router.push(DashboardRoutes.classRooms);
  });

  return (
    <Box className="h-full p-5 space-y-6">
      <Box className="flex items-center justify-between">
        <Box className="flex items-center gap-2">
          <ButtonIcon
            className="rounded-full !border !border-brandColor-active/20 !p- flex items-center justify-center"
            onClick={() => router.back()}
          >
            <Image src={LeftIcon} alt="" />
          </ButtonIcon>
          <Typography className="!text-xl !font-semibold">Add New Classroom</Typography>
        </Box>
        <Button className="!rounded-lg !px-8" onClick={onSave}>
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
              value={minAge}
              onChangeValue={(value) => setMinAge(value as string)}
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
              value={maxAge}
              onChangeValue={(value) => setMaxAge(value as string)}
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
              onChangeValue={(value) => setAssignedStaff(value as string)}
              textFieldProps={{
                label: "Assigned Staff (select more than 1 staff)",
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
}
