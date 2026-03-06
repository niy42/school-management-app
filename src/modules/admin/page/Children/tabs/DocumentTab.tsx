/* eslint-disable @typescript-eslint/no-explicit-any */

import { Typography, Grid, Box } from "@mui/material";

import React from "react";
import { Button } from "@/modules/shared/component/Button";
import Image from "next/image";

import { Control } from "react-hook-form";
import Dropzone from "react-dropzone";
import UploadState from "@/modules/shared/assets/images/file-upload.png";

export default function DocumentTab({
  control,
  handleImageUpload,
  selectedImage,
}: {
  control: Control<any>;
  handleImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  selectedImage: string | null;
}) {
  return (
    <Box className="flex flex-col gap-5 !bg-white !px-5 rounded-xl pb-5">
      <Box className="py-4 border-b border-border-lightGray flex flex-col">
        <Typography className="!font-bold  !text-lg !text-primary-dark">
          Document & Files
        </Typography>
        <Typography className="!font-normal !text-sm !text-text-gray">
          Basic information about your child.
        </Typography>
      </Box>

      <Dropzone onDrop={(files) => console.log(files)}>
        {({ getRootProps, getInputProps }) => (
          <section className="border border-dashed border-border-input rounded-2xl py-8 px-4">
            <Box
              {...getRootProps()}
              className="w-full flex flex-col gap-y-3 items-center justify-center"
            >
              <>
                <input {...getInputProps()} />
                <Box className="flex flex-col gap-y-3 items-center justify-center cursor-pointer">
                  <Image src={UploadState} alt="image-upload-img" className="w-12 h-12" />
                  <Box className="flex flex-col gap-y-0.5 items-center ">
                    <p className="!text-xs !text-grey500">
                      <span className="!font-semibold !text-primary-text">Click to upload</span> or
                      drag and drop
                    </p>
                    <p className="!text-[10px] !text-brandColor-inactive">
                      PDF, PNG, WORD or DOCX (max. 12MB)
                    </p>
                  </Box>
                </Box>
              </>
              OR
              <Button className="!rounded-sm">
                <Typography className="!font-medium !text-xs  !text-white">Browse Files</Typography>
              </Button>
            </Box>
          </section>
        )}
      </Dropzone>
    </Box>
  );
}
