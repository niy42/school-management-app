"use client";

import type React from "react";
import { useParams, usePathname } from "next/navigation";
import { ChildrenLayout } from "@/layout/Shared/childrenLayout";
import ProfilePage from "@/components/ProfilePage/profilePage";
import ParentPage from "@/screens/ParentPage/parentPage";
import DocumentsPage from "@/screens/DocumentsPage/documentsPage";
import EditIcon from "@/modules/shared/assets/svgs/editIcon.svg";
import { Box, IconButton, Typography } from "@mui/material";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { useRouter } from "next/navigation";
import { useChildDetail } from "./hooks/useChildDetail";
import ConfirmModal from "@/components/ConfirmModal/confirmModal";
import WarnIcon from "@/modules/shared/assets/svgs/warnIcon.svg";
import TrashIcon from "@/modules/shared/assets/svgs/trashicon.svg";
import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";
import Image from "next/image";

import { useState } from "react";
import { Button } from "@/modules/shared/component/Button";

type DetailTab = "profile" | "parent" | "documents";

interface ChildDetailPageProps {
  params: Promise<{ id: string; tab: string }>;
}

export const ChildDetail: React.FC<ChildDetailPageProps> = ({ params }) => {
  const router = useRouter();
  const { id, tab } = useParams<{ id: string; tab: string }>();
  const pathname = usePathname();

  const isEdit = pathname.includes("edit");

  const {
    childName,
    deactivateModalOpen,
    setDeactivateModalOpen,
    deleteModalOpen,
    setDeleteModalOpen,
    handleDeactivate,
    handleDelete,
  } = useChildDetail(id as string);

  const [activeTab, setActiveTab] = useState<DetailTab>((tab as DetailTab) || "profile");

  let content: React.ReactNode;
  switch (activeTab) {
    case "profile":
      content = <ProfilePage childId={id} />;
      break;
    case "parent":
      content = <ParentPage childId={id} />;
      break;
    case "documents":
      content = <DocumentsPage childId={id} />;
      break;
    default:
      content = <ProfilePage childId={id} />;
      break;
  }

  const tabs: { id: DetailTab; label: string }[] = [
    { id: "profile", label: "Profile" },
    { id: "parent", label: "Parents" },
    { id: "documents", label: "Documents" },
  ];

  return (
    <>
      <ChildrenLayout>
        <Box className="flex items-center w-full justify-between">
          <Box className="flex items-center gap-3">
            <IconButton
              onClick={() => router.back()}
              className="rounded-full !border !border-brandColor-active/20 !p- flex items-center justify-center"
            >
              <Image src={LeftIcon || "/placeholder.svg"} alt="back" width={20} height={20} />
            </IconButton>
            <Box className="flex flex-row items-center gap-2">
              <Typography className="!text-xl !font-semibold">{`${childName}`}</Typography>
              {!!id && !isEdit && (
                <Box
                  className={`flex items-center justify-center gap-2 px-2 py-1 rounded-full  w-[auto] bg-green-100 text-green-700`}
                >
                  <span className="!text-sm !font-medium font-avenir">Active</span>
                </Box>
              )}
            </Box>
          </Box>
          <Button
            onClick={() => router.push(`${DashboardRoutes.children}/${id}/edit`)}
            className="!rounded-lg !px-4"
            startIcon={<EditIcon />}
          >
            Edit Profile
          </Button>
        </Box>
        <Box className="border-b border-border-lightGray flex items-center gap-2 mb-4 w-full">
          {tabs.map((tabItem) => (
            <button
              key={tabItem.id}
              className={`!text-sm !font-normal pb-2 px-3 ${
                activeTab === tabItem.id
                  ? "!text-brandColor-active border-b !font-medium !border-brandColor-active"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab(tabItem.id)}
            >
              {tabItem.label}
            </button>
          ))}
        </Box>
        {content}
      </ChildrenLayout>

      <ConfirmModal
        open={deactivateModalOpen}
        onClose={() => setDeactivateModalOpen(false)}
        onConfirm={handleDeactivate}
        icon={<WarnIcon />}
        title="Are you sure you want to deactivate this child?"
        description="You will be able to reactivate this child later."
        confirmLabel="Deactivate"
        cancelLabel="Cancel"
      />

      <ConfirmModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDelete}
        icon={<TrashIcon />}
        title="Are you sure you want to delete this child?"
        description="This action cannot be undone. Once deleted, all related data will be permanently removed."
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </>
  );
};

export default ChildDetail;
