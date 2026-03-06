"use client";

import React from "react";
import { Box, Typography, IconButton, Collapse } from "@mui/material";
import { ButtonIcon } from "@/modules/shared/component/ButtonIcon";
import { useRouter } from "next/navigation";

import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";
import CalendarIcon from "@/modules/shared/assets/svgs/calendarLinear.svg";
import ChevronDownIcon from "@/modules/shared/assets/svgs/downIcon.svg";
import EditIcon from "@/modules/shared/assets/svgs/editColored.svg";
import TrashIcon from "@/modules/shared/assets/svgs/trash.svg";
import useCreateLesson from "./hooks/useManageCurriculum";
import Image from "next/image";
import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import { Dropdown } from "@/modules/shared/component/Dropdown";
import { Button } from "@/modules/shared/component/Button";
import { CWTextArea } from "@/modules/shared/component/FormFields/CWTextArea";
import UploadState from "@/modules/shared/assets/images/file-upload.png";
import { assignedStaff, academicYear, terms, classOptions } from "./manageCurriculum.constants";
import PlusIcon from "@/modules/shared/assets/svgs/addBorder.svg";
import SendIcon from "@/modules/shared/assets/svgs/publish.svg";
import { AddSubjectModal } from "@/modules/admin/component/AddSubjectModal";

export function ManageCurriculum() {
  const router = useRouter();
  const {
    control,
    curriculumId,
    handleSubmit,
    handleSaveDraft,
    selectedCategories,
    setSelectedCategories,
    subjects,
    isSubjectModalOpen,
    openAddSubjectModal,
    openEditSubjectModal,
    closeSubjectModal,
    handleAddSubject,
    handleDeleteSubject,
    editingSubject,
    expandedSubjects,
    toggleSubjectExpand,
    subjectControl,
    handleSubjectFileUpload,
    handleRemoveSubjectAttachment,
    subjectFormInstance,
  } = useCreateLesson();

  const subjectAttachments = subjectFormInstance.getValues("attachments") || [];

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const getFileTypeLabel = (type: string): string => {
    if (type === "application/pdf") return "PDF";
    if (type === "application/msword") return "DOC";
    if (type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
      return "DOCX";
    return "Unknown";
  };

  return (
    <>
      <Box className="h-full p-5 pb-8 space-y-6">
        <Box className="flex items-center justify-between">
          <Box className="flex items-center gap-2">
            <ButtonIcon
              className="rounded-full !border !border-brandColor-active/20 !p- flex items-center justify-center"
              onClick={() => router.back()}
            >
              <Image src={LeftIcon} alt="" />
            </ButtonIcon>
            <Typography className="!text-2xl !font-semibold !text-text-primary">
              {curriculumId ? "Edit Curriculum" : "Create Curriculum"}
            </Typography>
          </Box>
          <Box className="flex gap-2">
            {!curriculumId && (
              <Button
                className="!rounded-lg !px-4 !bg-transparent !text-sm !text-primary-dark !border !border-border-table"
                onClick={handleSaveDraft}
                startIcon={<EditIcon />}
              >
                Save to Draft
              </Button>
            )}
            <Button
              disabled={subjects.length === 0}
              className="!rounded-lg !px-4 !text-sm disabled:cursor-no-drop"
              onClick={handleSubmit}
              startIcon={!curriculumId && <SendIcon />}
            >
              {curriculumId ? "Save" : "Publish"}
            </Button>
          </Box>
        </Box>
        <Box className="bg-white p-4 rounded-xl">
          <Box className=" flex flex-col gap-3">
            <Box className="flex gap-3 w-full">
              <CWTextField
                control={control}
                name="curriculum_title"
                label="Curriculum Title"
                placeholder="Enter curriculum title"
                labelOnTop
                labelClassName="!text-sm !font-medium !text-input-gray"
                inputClasses="mt-1 !text-xs !h-10 !text-input-gray placeholder:!text-input-gray"
                className="flex-1"
              />
              <Dropdown
                options={classOptions}
                isForm
                isMultipleSelect
                textFieldProps={{
                  label: "Class (select more than 1)",
                  labelClassName: "!text-sm !font-medium !text-input-gray",
                  placeholder: "Select lesson subject",
                  inputClasses: "mt-1 !text-xs !h-10 !text-input-gray",
                  labelOnTop: true,
                  className: "!w-full",
                }}
                dialogBodyClassName="!p-0"
                maxDialogWidth={100}
                selectedValues={selectedCategories}
                onSelectedValues={(values) => setSelectedCategories(values as string[])}
              />
            </Box>
            <Box className=" flex gap-3">
              <Dropdown
                options={academicYear}
                isForm
                textFieldProps={{
                  label: "Academic year",
                  labelClassName: "!text-sm !font-medium !text-input-gray",
                  placeholder: "Select academic year",
                  inputClasses: "mt-1 !text-xs !h-10 !text-input-gray",
                  labelOnTop: true,
                  className: "!w-full",
                }}
                dialogBodyClassName="!p-0"
                maxDialogWidth={100}
              />
              <Dropdown
                options={terms}
                isForm
                textFieldProps={{
                  label: "Term",
                  labelClassName: "!text-sm !font-medium !text-input-gray",
                  placeholder: "Select term",
                  inputClasses: "mt-1 !text-xs !h-10 !text-input-gray",
                  labelOnTop: true,
                  className: "!flex !justify-center ",
                }}
              />
              {!curriculumId && (
                <Dropdown
                  options={assignedStaff}
                  isForm
                  textFieldProps={{
                    label: "Assigned Staff",
                    labelClassName: "!text-sm !font-medium !text-input-gray",
                    placeholder: "Select staff",
                    inputClasses: "mt-1 !text-xs !h-10 !text-input-gray",
                    labelOnTop: true,
                    className: "!flex !justify-center ",
                  }}
                />
              )}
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
                inputClasses="mt-1 !text-xs !h-10 !text-input-gray"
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
                inputClasses="mt-1 !text-xs !h-10 !text-input-gray placeholder:!text-input-gray"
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
                inputClasses="mt-1 !text-xs !px-3.5 !py-3 !text-input-gray placeholder:!text-input-gra"
                className="w-full"
              />
            </Box>
          </Box>
        </Box>

        <Box className="bg-white p-5  rounded-xl">
          <Box className="flex items-center justify-between mb-4">
            <Box className="flex flex-col gap-1">
              <Typography className="!text-sm !font-semibold !text-primary-dark">
                Subjects ({subjects.length})
              </Typography>
              <Typography className="!text-xs !text-text-tertiary/70">
                Add subjects that will be part of this curriculum
              </Typography>
            </Box>
            <Button
              className="!rounded-lg !px-4 !bg-transparent !text-text-tertiary/70 !border-none !text-sm !border-border-table"
              // startIcon={<Image src={PlusIcon} alt="Add" width={16} height={16} />}
              startIcon={<PlusIcon />}
              onClick={openAddSubjectModal}
            >
              Add Subject
            </Button>
          </Box>

          {subjects.length === 0 ? (
            <Box className="flex flex-col items-center justify-center py-12">
              <Typography className="!text-lg !font-medium !text-primary-lightGreen/30">
                No subjects added yet
              </Typography>
            </Box>
          ) : (
            <Box className="flex flex-col gap-3 ">
              {subjects.map((subject) => {
                const isExpanded = expandedSubjects.has(subject.id);
                return (
                  <Box
                    key={subject.id}
                    className="border border-border-input rounded-lg overflow-hidden"
                  >
                    <Box className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                      <Box className="flex items-center gap-3 flex-1">
                        <Box className="flex flex-col flex-1">
                          <Typography className="!text-sm !font-semibold !text-text-tertiary">
                            {subject.name}
                          </Typography>
                          <Typography className="!text-xs !text-text-tertiary/70">
                            {subject.attachments.length} attachment
                            {subject.attachments.length !== 1 ? "s" : ""}
                          </Typography>
                        </Box>
                      </Box>
                      <Box className="flex items-center gap-3.5">
                        <IconButton
                          size="small"
                          onClick={() => toggleSubjectExpand(subject.id)}
                          className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                        >
                          <ChevronDownIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => openEditSubjectModal(subject)}
                          // className="!p-2 !text-black"
                        >
                          <EditIcon className="w-5" />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteSubject(subject.id)}
                          // className="!p-2"
                        >
                          <TrashIcon className="w-" />
                        </IconButton>
                      </Box>
                    </Box>

                    <Collapse in={isExpanded}>
                      <Box className="px-4 pb-4 pt-2 border-t border-border-input">
                        <Box className="flex flex-col gap-4 mt-4">
                          <Box>
                            <Typography className="!text-sm !font-semibold !text-primary-dark mb-2">
                              Description
                            </Typography>
                            <Typography className="!text-sm !text-gray-700">
                              {subject.description}
                            </Typography>
                          </Box>

                          {subject.attachments.length > 0 && (
                            <Box>
                              <Typography className="!text-sm !font-semibold !text-primary-dark mb-2">
                                Attachments
                              </Typography>
                              <Box className="grid grid-cols-2 gap-3">
                                {subject.attachments.map((attachment, index) => (
                                  <Box
                                    key={index}
                                    className="flex items-center gap-3 p-3 border border-border-input rounded-lg bg-gray-50"
                                  >
                                    <Box className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                      <Typography className="!text-xs !font-semibold !text-blue-600">
                                        {getFileTypeLabel(attachment.type)}
                                      </Typography>
                                    </Box>
                                    <Box className="flex flex-col flex-1 min-w-0">
                                      <Typography className="!text-sm !font-medium !text-primary-text truncate">
                                        {attachment.name}
                                      </Typography>
                                      <Typography className="!text-xs !text-gray-500">
                                        File Format: {getFileTypeLabel(attachment.type)} • File
                                        Size: {formatFileSize(attachment.size)}
                                      </Typography>
                                    </Box>
                                  </Box>
                                ))}
                              </Box>
                            </Box>
                          )}
                        </Box>
                      </Box>
                    </Collapse>
                  </Box>
                );
              })}
            </Box>
          )}
        </Box>
      </Box>

      <AddSubjectModal
        isOpen={isSubjectModalOpen}
        onClose={closeSubjectModal}
        onSubmit={handleAddSubject}
        control={subjectControl}
        attachments={subjectAttachments}
        onFileUpload={handleSubjectFileUpload}
        onRemoveAttachment={handleRemoveSubjectAttachment}
        isEditing={!!editingSubject}
      />
    </>
  );
}
