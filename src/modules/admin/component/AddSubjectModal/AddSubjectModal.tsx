"use client";

import React, { useEffect } from "react";
import { Box, Typography, IconButton } from "@mui/material";

import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import { CWTextArea } from "@/modules/shared/component/FormFields/CWTextArea";
import { Button } from "@/modules/shared/component/Button";
import Dropzone from "react-dropzone";
import Image from "next/image";
import UploadState from "@/modules/shared/assets/images/file-upload.png";
import ClearIcon from "@/modules/shared/assets/svgs/closeIcon.svg";
import { Control } from "react-hook-form";
import { Modal } from "@/modules/shared/component/modal";
import {
  MAX_ATTACHMENTS,
  SubjectFormValues,
} from "@/modules/admin/page/ManageCurriculum/manageCurriculum.constants";

interface AddSubjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
  control: Control<SubjectFormValues>;
  attachments: File[];
  onFileUpload: (files: File[]) => void;
  onRemoveAttachment: (index: number) => void;
  isEditing?: boolean;
}

export const AddSubjectModal: React.FC<AddSubjectModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  control,
  attachments = [],
  onFileUpload,
  onRemoveAttachment,
  isEditing = false,
}) => {
  // Register attachments field with react-hook-form
  useEffect(() => {
    if (control && control.register) {
      control.register("attachments");
    }
  }, [control]);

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
    <Modal isOpen={isOpen} onClose={onClose} className="!max-w-xl w-full rounded-xl !p-5">
      <Box className="flex flex-col gap-4">
        <Box className="flex items-center border-b border-border-input  pb-3 justify-between">
          <Typography className="!text-lg !font-bold !text-primary-dark">
            {isEditing ? "Edit Subject" : "Add Subject"}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <ClearIcon />
          </IconButton>
        </Box>

        <Box className="flex flex-col gap-5">
          <CWTextField
            control={control}
            name="name"
            label="Subject Name"
            placeholder="Enter subject name"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray"
            className="w-full"
          />

          <CWTextArea
            control={control}
            name="description"
            label="Description"
            placeholder="Enter brief description..."
            rows={4}
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-xs !px-3.5 !py-4 !text-input-gray"
            className="w-full"
          />

          <Box className="flex flex-col gap-2">
            <Typography className="!text-sm !font-medium !text-input-gray">
              Attachments {attachments.length > 0 && `(${attachments.length}/${MAX_ATTACHMENTS})`}
            </Typography>
            {attachments.length < MAX_ATTACHMENTS && (
              <Dropzone
                onDrop={onFileUpload}
                accept={{
                  "application/pdf": [".pdf"],
                  "application/msword": [".doc"],
                  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
                    ".docx",
                  ],
                }}
                maxSize={3 * 1024 * 1024}
              >
                {({ getRootProps, getInputProps }) => (
                  <section className="border border-dashed border-border-input rounded-2xl py-6 px-4">
                    <Box {...getRootProps()} className="w-full">
                      <input {...getInputProps()} />
                      <Box className="flex flex-col gap-y-3 items-center justify-center cursor-pointer">
                        <Image src={UploadState} alt="image-upload-img" className="w-12 h-12" />
                        <Box className="flex flex-col gap-y-0.5 items-center">
                          <p className="!text-xs !text-grey500">
                            <span className="!font-semibold !text-primary-text">
                              Click to upload
                            </span>{" "}
                            or drag and drop
                          </p>
                          <p className="!text-[10px] !text-brandColor-inactive">
                            PDF, DOC, DOCX (max. 3MB per file, up to {MAX_ATTACHMENTS} files)
                          </p>
                        </Box>
                      </Box>
                    </Box>
                  </section>
                )}
              </Dropzone>
            )}

            {attachments.length > 0 && (
              <Box className="flex flex-col gap-2 mt-2">
                {attachments.map((file, index) => (
                  <Box
                    key={index}
                    className="flex items-center justify-between p-3 border border-border-input rounded-lg bg-gray-50"
                  >
                    <Box className="flex items-center gap-3 flex-1">
                      <Box className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Typography className="!text-xs !font-semibold !text-blue-600">
                          {getFileTypeLabel(file.type)}
                        </Typography>
                      </Box>
                      <Box className="flex flex-col flex-1">
                        <Typography className="!text-sm !font-medium !text-primary-text">
                          {file.name}
                        </Typography>
                        <Typography className="!text-xs !text-gray-500">
                          File Format: {getFileTypeLabel(file.type)} • File Size:{" "}
                          {formatFileSize(file.size)}
                        </Typography>
                      </Box>
                    </Box>
                    <IconButton
                      size="small"
                      onClick={() => onRemoveAttachment(index)}
                      className="!ml-2"
                    >
                      <ClearIcon />
                    </IconButton>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Box>

        <Box className="flex gap-2 justify-end pt-2">
          <Button
            variant="outlined"
            className="!rounded-lg !px-6 !bg-transparent !text-primary-dark !border !border-border-table"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button className="!rounded-lg !px-6" onClick={onSubmit}>
            {isEditing ? "Update" : "Save"}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};
