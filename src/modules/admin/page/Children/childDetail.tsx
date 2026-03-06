"use client";

import type React from "react";
import { useState } from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";
import { Button } from "@/modules/shared/component/Button";
import { ButtonIcon } from "@/modules/shared/component/ButtonIcon";
import { useRouter, useParams } from "next/navigation";
import ProfileTab from "./tabs/ProfileTab";
import { ParentTab } from "./tabs/ParentTab";
import DocumentTab from "./tabs/DocumentTab";
import ConfirmModal from "@/components/ConfirmModal/confirmModal";
import WarnIcon from "@/modules/shared/assets/svgs/warnIcon.svg";
import TrashIcon from "@/modules/shared/assets/svgs/trashicon.svg";
import { showToast } from "@/modules/shared/component/Toast";
import useAddChild from "./hook/useAddChild";

type ChildDetailTab = "profile" | "parent" | "documents";

interface ChildDetailProps {
  isEditMode?: boolean;
}

export const ChildDetail: React.FC<ChildDetailProps> = ({ isEditMode = false }) => {
  const router = useRouter();
  const params = useParams();
  const [activeTab, setActiveTab] = useState<ChildDetailTab>("profile");
  const [deactivateModal, setDeactivateModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const {
    control,
    //   activeTab,
    //   setActiveTab,
    goNext,
    goPrev,
    handleSave,
    selectedImage,
    handleImageUpload,
    // Additional hooks or variables can be added here
  } = useAddChild();

  const tabs = [
    { id: "profile", label: "Profile" },
    { id: "parent", label: "Parents" },
    { id: "documents", label: "Documents" },
  ];

  const handleDeactivate = () => {
    setDeactivateModal(false);
    showToast({
      message: "Child Deactivated",
      description: "The child has been successfully deactivated.",
      severity: "success",
      duration: 3000,
    });
    router.back();
  };

  const handleDelete = () => {
    setDeleteModal(false);
    showToast({
      message: "Child Deleted",
      description: "The child has been successfully deleted.",
      severity: "success",
      duration: 3000,
    });
    router.back();
  };

  return (
    <Box className="h-full p-5 space-y-6">
      <Box className="flex items-center justify-between">
        <Box className="flex items-center gap-2">
          <ButtonIcon
            className="rounded-full !border !border-brandColor-active/20 !p-2 flex items-center justify-center"
            onClick={() => router.back()}
          >
            <Image src={LeftIcon || "/placeholder.svg"} alt="back" />
          </ButtonIcon>
          <Typography className="!text-2xl !font-semibold">
            {isEditMode ? "Edit Child" : "Child Profile"}
          </Typography>
        </Box>
        <Box className="flex gap-2">
          {!isEditMode && (
            <>
              <Button
                className="!rounded-lg !px-8"
                // onClick={() => router.push(`${router.asPath}/edit`)}
              >
                Edit Profile
              </Button>
              <Box className="flex gap-2">
                <Button
                  variant="outlined"
                  className="!rounded-lg !px-8"
                  onClick={() => setDeactivateModal(true)}
                >
                  Deactivate
                </Button>
                <Button
                  variant="outlined"
                  className="!rounded-lg !px-8 !text-red-600"
                  onClick={() => setDeleteModal(true)}
                >
                  Delete
                </Button>
              </Box>
            </>
          )}
          {isEditMode && <Button className="!rounded-lg !px-8">Save Changes</Button>}
        </Box>
      </Box>

      {/* Tabs */}
      <Box className=" rounded-2xl px-4 flex flex-col gap-5">
        <Box className="border-b border-border-lightGray flex items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`!text-sm !font-normal pb-2 px-3 ${
                activeTab === (tab.id as ChildDetailTab)
                  ? "!text-brandColor-active border-b !font-medium !border-brandColor-active"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab(tab.id as ChildDetailTab)}
            >
              {tab.label}
            </button>
          ))}
        </Box>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <ProfileTab control={control} handleImageUpload={() => {}} selectedImage={null} />
        )}

        {/* Parent Tab */}
        {activeTab === "parent" && (
          <ProfileTab control={control} handleImageUpload={() => {}} selectedImage={null} />
        )}

        {/* Documents Tab */}
        {activeTab === "documents" && (
          <DocumentTab control={control} handleImageUpload={() => {}} selectedImage={null} />
        )}
      </Box>

      {/* Deactivate Modal */}
      <ConfirmModal
        open={deactivateModal}
        onClose={() => setDeactivateModal(false)}
        onConfirm={handleDeactivate}
        icon={<WarnIcon />}
        title="Are you sure you want to deactivate this child?"
        description="You will be able to reactivate this child later."
        confirmLabel="Deactivate"
        cancelLabel="Cancel"
      />

      {/* Delete Modal */}
      <ConfirmModal
        open={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={handleDelete}
        icon={<TrashIcon />}
        title="Are you sure you want to delete this child?"
        description="This action cannot be undone. Once deleted, all related data will be permanently removed."
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </Box>
  );
};
