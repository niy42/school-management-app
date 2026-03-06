/* eslint-disable @typescript-eslint/no-require-imports */
"use client";

import React from "react";
import { Parent, useParent } from "./hook/parent";
import ParentIcon from "@/modules/shared/assets/images/parent1.png";
import ParentIcon2 from "@/modules/shared/assets/images/parent2.png";
import { Avatar, Typography, Box } from "@mui/material";

export default function ParentPage({ childId, parents }: { childId: string; parents?: Parent[] }) {
  const { defaultParents } = useParent();
  const list = parents && parents.length > 0 ? parents : defaultParents;

  const getInitials = (p: Parent) => {
    const names = `${p.firstName ?? ""} ${p.lastName ?? ""}`.trim();
    if (!names) return "—";
    return names
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <div className=" w-full grid grid-cols-2 gap-4 items-center">
      <Box className="rounded-3xl shadow-none border w-full border-brandColor-active/20 bg-white max-w-xl max-h-[160px]  p-5">
        <Box className="flex gap-4 items-center w-full">
          <Avatar
            src="/assets/avatars/parent1.png"
            alt="parent image"
            sx={{ width: 70, height: 70 }}
          />
          <Box className="flex flex-col gap-3 w-full">
            <Box className="flex flex-col gap-0.5">
              <Typography className="!text-base !font-medium !text-textColor">
                John Johnson
              </Typography>
              <Typography className="!text-sm !text-textColor/80/80 !font-normal">
                Father
              </Typography>
            </Box>
            <Box className="flex items-center justify-between">
              <Box className="flex flex-col gap-0.5 y">
                <Typography className="!text-sm !text-textColor/80 !font-normal">
                  Email Address
                </Typography>
                <Typography className="!text-base !font-normal !text-textColor">
                  john_johnson@gmail.com
                </Typography>
              </Box>
              <Box className="w-[1px] bg-border-lightGray h-[50px]" />
              <Box className="flex flex-col gap-0.5 ">
                <Typography className="!text-sm !text-textColor/80 !font-normal">
                  Phone Number:
                </Typography>
                <Typography className="!text-base !font-normal !text-textColor">
                  +234 801 234 5678
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box className="rounded-3xl shadow-none border w-full border-brandColor-active/20 bg-white max-w-xl max-h-[160px]  p-5">
        <Box className="flex gap-4 items-center w-full">
          <Avatar
            src="/assets/avatars/parent2.png"
            alt="parent image"
            sx={{ width: 70, height: 70 }}
          />
          <Box className="flex flex-col gap-3 w-full">
            <Box className="flex flex-col gap-0.5">
              {" "}
              <Typography className="!text-base !font-medium !text-textColor">
                John Johnson
              </Typography>
              <Typography className="!text-sm !text-textColor/80/80 !font-normal">
                Father
              </Typography>
            </Box>
            <Box className="flex items-center justify-between">
              <Box className="flex flex-col gap-0.5 y">
                <Typography className="!text-sm !text-textColor/80 !font-normal">
                  Email Address
                </Typography>
                <Typography className="!text-base !font-normal !text-textColor">
                  john_johnson@gmail.com
                </Typography>
              </Box>
              <Box className="w-[1px] bg-border-lightGray h-[50px]" />
              <Box className="flex flex-col gap-0.5 ">
                <Typography className="!text-sm !text-textColor/80 !font-normal">
                  Phone Number:
                </Typography>
                <Typography className="!text-base !font-normal !text-textColor">
                  +234 801 234 5678
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box className="rounded-3xl shadow-none border w-full border-brandColor-active/20 bg-white max-w-xl max-h-[160px]  p-5">
        <Box className="flex gap-4 items-center w-full">
          <Avatar
            src="/assets/avatars/parent1.png"
            alt="parent image"
            sx={{ width: 70, height: 70 }}
          />
          <Box className="flex flex-col gap-3 w-full">
            <Box className="flex flex-col gap-0.5">
              {" "}
              <Typography className="!text-base !font-medium !text-textColor">
                John Johnson
              </Typography>
              <Typography className="!text-sm !text-textColor/80/80 !font-normal">
                Father
              </Typography>
            </Box>
            <Box className="flex items-center justify-between">
              <Box className="flex flex-col gap-0.5 y">
                <Typography className="!text-sm !text-textColor/80 !font-normal">
                  Email Address
                </Typography>
                <Typography className="!text-base !font-normal !text-textColor">
                  john_johnson@gmail.com
                </Typography>
              </Box>
              <Box className="w-[1px] bg-border-lightGray h-[50px]" />
              <Box className="flex flex-col gap-0.5 ">
                <Typography className="!text-sm !text-textColor/80 !font-normal">
                  Phone Number:
                </Typography>
                <Typography className="!text-base !font-normal !text-textColor">
                  +234 801 234 5678
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box className="rounded-3xl shadow-none border w-full border-brandColor-active/20 bg-white max-w-xl max-h-[160px]  p-5">
        <Box className="flex gap-4 items-center w-full">
          <Avatar
            src="/assets/avatars/parent2.png"
            alt="parent image"
            sx={{ width: 70, height: 70 }}
          />
          <Box className="flex flex-col gap-3 w-full">
            <Box className="flex flex-col gap-0.5">
              {" "}
              <Typography className="!text-base !font-medium !text-textColor">
                John Johnson
              </Typography>
              <Typography className="!text-sm !text-textColor/80/80 !font-normal">
                Father
              </Typography>
            </Box>
            <Box className="flex items-center justify-between">
              <Box className="flex flex-col gap-0.5 y">
                <Typography className="!text-sm !text-textColor/80 !font-normal">
                  Email Address
                </Typography>
                <Typography className="!text-base !font-normal !text-textColor">
                  john_johnson@gmail.com
                </Typography>
              </Box>
              <Box className="w-[1px] bg-border-lightGray h-[50px]" />
              <Box className="flex flex-col gap-0.5 ">
                <Typography className="!text-sm !text-textColor/80 !font-normal">
                  Phone Number:
                </Typography>
                <Typography className="!text-base !font-normal !text-textColor">
                  +234 801 234 5678
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </div>
  );
}
