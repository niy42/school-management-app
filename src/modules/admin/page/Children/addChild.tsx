"use client";

import type React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";

import { Button } from "@/modules/shared/component/Button";
import { ButtonIcon } from "@/modules/shared/component/ButtonIcon";

import useAddChild, { type AddChildTab } from "./hook/useAddChild";
import { useRouter } from "next/navigation";
import ProfileTab from "./tabs/ProfileTab";
import { ParentTab } from "./tabs/ParentTab";
import DocumentTab from "./tabs/DocumentTab";

export const AddChildPage: React.FC = () => {
  const router = useRouter();
  const {
    control,
    activeTab,
    setActiveTab,
    goNext,
    goPrev,
    handleSave,
    selectedImage,
    handleImageUpload,
    parents,
    addParent,
    removeParent,
    // Additional hooks or variables can be added here
  } = useAddChild();

  const isDocuments = activeTab === "documents";

  return (
    <Box className="h-full p-5 space-y-6">
      <Box className="flex items-center justify-between">
        <Box className="flex items-center gap-2">
          <ButtonIcon
            className="rounded-full !border !border-brandColor-active/20 !p- flex items-center justify-center"
            onClick={() => router.back()}
          >
            <Image src={LeftIcon || "/placeholder.svg"} alt="" />
          </ButtonIcon>
          <Typography className="!text-2xl !font-semibold">Add Child</Typography>
        </Box>
        <Box className="flex gap-2">
          {isDocuments ? (
            <Button className="!rounded-lg !px-8" onClick={handleSave}>
              Save
            </Button>
          ) : (
            <Button className="!rounded-lg !px-8" onClick={goNext}>
              Next
            </Button>
          )}
        </Box>
      </Box>

      {/* Tabs */}
      <Box className=" rounded-2xl flex flex-col gap-5">
        <Box className="border-b border-border-lightGray flex items-center gap-2">
          {[
            { id: "profile", label: "Profile" },
            { id: "parent", label: "Parent" },
            { id: "documents", label: "Documents" },
          ].map((t) => (
            <button
              key={t.id}
              className={`!text-sm !font-normal pb-2 px-3 ${
                activeTab === (t.id as AddChildTab)
                  ? "!text-brandColor-active border-b !font-medium !border-brandColor-active"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab(t.id as AddChildTab)}
            >
              {t.label}
            </button>
          ))}
        </Box>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <ProfileTab
            control={control}
            handleImageUpload={handleImageUpload}
            selectedImage={selectedImage}
          />
        )}

        {/* Parent Tab */}
        {activeTab === "parent" && (
          <ParentTab
            control={control}
            handleImageUpload={handleImageUpload}
            selectedImage={selectedImage}
            parents={parents}
            addParent={addParent}
            removeParent={removeParent}
          />
        )}

        {/* Documents Tab */}
        {activeTab === "documents" && (
          <Box className="flex flex-col">
            <DocumentTab
              control={control}
              handleImageUpload={handleImageUpload}
              selectedImage={selectedImage}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
};
