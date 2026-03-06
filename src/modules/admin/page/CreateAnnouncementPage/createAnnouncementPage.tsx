"use client";

import type React from "react";
import { useRouter } from "next/navigation";

import { Box, Typography, IconButton } from "@mui/material";
import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import { Button } from "@/modules/shared/component/Button";
import ClearIcon from "@/modules/shared/assets/svgs/closeIcon.svg";
import type { Control } from "react-hook-form";
import { ButtonIcon } from "@/modules/shared/component/ButtonIcon";

import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";

import ChevronDownIcon from "@/modules/shared/assets/svgs/downIcon.svg";
import EditIcon from "@/modules/shared/assets/svgs/editColored.svg";
import TrashIcon from "@/modules/shared/assets/svgs/trash.svg";

import Dropzone from "react-dropzone";
import Image from "next/image";

import { Dropdown } from "@/modules/shared/component/Dropdown";

import { CWTextArea } from "@/modules/shared/component/FormFields/CWTextArea";
import UploadState from "@/modules/shared/assets/images/file-upload.png";

import useCreateAnnouncementPage from "./hooks/useCreateAnnouncementPage";
import PlusIcon from "@/modules/shared/assets/svgs/addBorder.svg";
import SendIcon from "@/modules/shared/assets/svgs/publish.svg";
import dynamic from "next/dynamic";

// Dynamically import EditorComponent to avoid SSR issues
const EditorComponent = dynamic(() => import("@/components/Editor/editor"), {
  ssr: false,
});

export const CreateAnnouncementPage: React.FC = ({}) => {
  // const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const { control, setValue, handleSaveDraft, handleSubmit } = useCreateAnnouncementPage();

  return (
    <Box className=" h-full rounded-xl !p-5 pb-8 space-y-6">
      <Box className="flex items-center justify-between">
        <Box className="flex items-center gap-2">
          <ButtonIcon
            className="rounded-full !border !border-brandColor-active/20 !p- flex items-center justify-center"
            onClick={() => router.back()}
          >
            <Image src={LeftIcon} alt="" />
          </ButtonIcon>
          <Typography className="!text-xl !font-semibold !text-text-primary">
            Mid-Term Break Announcement
          </Typography>
        </Box>
        <Box className="flex gap-2">
          <Button
            className="!rounded-lg !px-4 !pl-5 !bg-background-offwhite/50 !text-sm !text-primary-dark !border !border-border-gray !bg-"
            onClick={handleSaveDraft}
            startIcon={<EditIcon />}
          >
            Save to Draft
          </Button>
          <Button
            // disabled={subjects.length === 0}
            className="!rounded-lg !px-4 !text-sm disabled:cursor-no-drop"
            onClick={handleSubmit}
            startIcon={<SendIcon />}
          >
            Publish
          </Button>
        </Box>
      </Box>
      <Box className="bg-white p-4 h-full rounded-xl">
        <Box className="flex flex-col gap-4">
          <Box className="flex items-center border-b border-border-input pb-3 justify-between">
            <Box>
              <Typography className="!text-lg !font-semibold !text-primary-dark">
                General Information
              </Typography>
              <Typography className="!text-xs !font-normal !text-primary-dark/30">
                Write a detailed information to let parents know what the announcement is about.
              </Typography>
            </Box>
          </Box>
          <Box className="flex flex-col gap-5">
            <CWTextField
              control={control}
              name="name"
              label="Announcement Title"
              placeholder="Enter a brief headline for the announcement"
              labelOnTop
              labelClassName="!text-sm !font-medium !text-input-gray"
              inputClasses="mt-1 !text-sm !h-10 !text-input-gray"
              className="w-full"
            />
            <EditorComponent
              onChange={(api, data) => {
                setValue("content", data);
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
