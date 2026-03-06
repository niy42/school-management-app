/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import { ButtonIcon } from "@/modules/shared/component/ButtonIcon";
import { useRouter } from "next/navigation";

import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";
import CalendarIcon from "@/modules/shared/assets/svgs/calendarLinear.svg";
import Dropzone from "react-dropzone";
import Image from "next/image";
import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import { Dropdown } from "@/modules/shared/component/Dropdown";
import { Button } from "@/modules/shared/component/Button";
import { CWTextArea } from "@/modules/shared/component/FormFields/CWTextArea";
import UploadState from "@/modules/shared/assets/images/file-upload.png";
import {
  classOptions,
  lessonDuration,
  lessonSubjects,
} from "../../modules/admin/page/ManageCurriculum/manageCurriculum.constants";

export default function EditLessonPage() {
  const router = useRouter();
  // You can plug in your own hook similar to useCreateLesson for editing
  const control = {} as any;
  const handleSubmit = () => {};

  return (
    <>
      <Box className="h-full p-5 space-y-6">
        <Box className="flex items-center justify-between">
          <Box className="flex items-center gap-2">
            <ButtonIcon
              className="rounded-full !border !border-brandColor-active/20 !p- flex items-center justify-center"
              onClick={() => router.back()}
            >
              <Image src={LeftIcon} alt="" />
            </ButtonIcon>
            <Typography className="!text-2xl !font-semibold !text-text-primary">
              Edit Lesson
            </Typography>
          </Box>
          <Button className="!rounded-lg !px-8" onClick={handleSubmit}>
            Update
          </Button>
        </Box>
        <Box className="bg-white p-3 rounded-xl">
          <Box className=" py-4 flex flex-col gap-3">
            <Box className="flex gap-3 w-full">
              <CWTextField
                control={control}
                name="lesson_title"
                label="Lesson Title"
                placeholder="Enter lesson title"
                labelOnTop
                labelClassName="!text-sm !font-medium !text-input-gray"
                inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
                className="flex-1"
              />
              <Dropdown
                options={lessonSubjects}
                isForm
                textFieldProps={{
                  label: "Lesson Subject",
                  labelClassName: "!text-sm !font-medium !text-input-gray",
                  placeholder: "Select lesson subject",
                  inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                  labelOnTop: true,
                  className: "!w-full",
                }}
                dialogBodyClassName="!p-0"
                maxDialogWidth={100}
              />
            </Box>
            <Box className=" flex gap-3">
              <Dropdown
                options={lessonDuration}
                isForm
                textFieldProps={{
                  label: "Lesson Duration",
                  labelClassName: "!text-sm !font-medium !text-input-gray",
                  placeholder: "Select lesson duration",
                  inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                  labelOnTop: true,
                  className: "!w-full",
                }}
                dialogBodyClassName="!p-0"
                maxDialogWidth={100}
              />
              <Dropdown
                options={classOptions}
                isForm
                textFieldProps={{
                  label: "Class",
                  labelClassName: "!text-sm !font-medium !text-input-gray",
                  placeholder: "Select class",
                  inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                  labelOnTop: true,
                  className: "!flex !justify-center ",
                }}
              />
            </Box>
            <Box className=" flex gap-3">
              <CWTextField
                control={control}
                name="startDate"
                label="Start Date"
                placeholder="DD/MM/YYYY"
                labelOnTop
                slots={{ openPickerIcon: CalendarIcon }}
                labelClassName="!text-sm !font-medium placeholder:!text-input-gray"
                inputClasses="mt-1 !text-sm !h-10 !text-input-gray"
                className="w-full"
                type="date"
              />
              <CWTextField
                control={control}
                name="endDate"
                label="End Date"
                placeholder="DD/MM/YYYY"
                labelOnTop
                slots={{ openPickerIcon: CalendarIcon }}
                labelClassName="!text-sm !font-medium placeholder:!text-input-gray"
                inputClasses="mt-1 !text-sm !h-10 !text-input-gray placeholder:!text-input-gray"
                className="w-full"
                type="date"
              />
            </Box>
            <Box className="">
              <CWTextArea
                control={control}
                name="description"
                label="Description"
                placeholder="Enter brief description..."
                labelOnTop
                labelClassName="!text-sm !font-medium !text-input-gray"
                inputClasses="mt-1 !text-sm !text-input-gray placeholder:!text-input-gra"
                className="w-full"
              />
            </Box>
            <Box className="flex flex-col gap-2">
              <Typography className="!text-sm !font-medium !text-input-gray ">
                {" "}
                Attachments
              </Typography>
              <Dropzone onDrop={(files) => console.log(files)}>
                {({ getRootProps, getInputProps }) => (
                  <section className="border border-dashed border-border-input rounded-2xl py-8 px-4">
                    <Box {...getRootProps()} className="w-full">
                      <>
                        <input {...getInputProps()} />
                        <Box className="flex flex-col gap-y-3 items-center justify-center cursor-pointer">
                          <Image src={UploadState} alt="image-upload-img" className="w-12 h-12" />
                          <Box className="flex flex-col gap-y-0.5 items-center ">
                            <p className="!text-xs !text-grey500">
                              <span className="!font-semibold !text-primary-text">
                                Click to upload
                              </span>{" "}
                              or drag and drop
                            </p>
                            <p className="!text-[10px] !text-brandColor-inactive">
                              PDF, PNG, WORD or DOCX (max. 12MB)
                            </p>
                          </Box>
                        </Box>
                      </>
                    </Box>
                  </section>
                )}
              </Dropzone>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
