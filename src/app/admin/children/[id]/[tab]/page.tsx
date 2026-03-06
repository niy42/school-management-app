// app/admin/children/[id]/[tab]/page.tsx
"use client";

import ProfileLayout from "@/layout/Shared/profileLayout";
import ProfilePage from "@/components/ProfilePage/profilePage";
import ParentPage from "@/screens/ParentPage/parentPage";
import DocumentsPage from "@/screens/DocumentsPage/documentsPage";
import { ChildrenLayout } from "@/layout/Shared/childrenLayout";
import EditIcon from "@/modules/shared/assets/svgs/editIcon.svg";
import { Box, Typography } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { DashboardRoutes } from "@/routes/dashboard.routes";

interface PageProps {
  params: Promise<{ id: string; tab: string }>;
}

export default function ChildTabPage({ params }: PageProps) {
  const { id } = useParams<{ id: string }>();
  const { tab } = useParams<{ tab: string }>();
  const router = useRouter();

  let content: React.ReactNode;
  switch (tab) {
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

  return (
    <ChildrenLayout
      title="Sarah Johnson"
      // onNext={() => router.push(`${DashboardRoutes.children}/${id}/edit/${id}/profile`)}
      buttonContent={
        <Box className="flex items-center gap-2">
          <EditIcon />{" "}
          <Typography className="!text-sm !font-medium font-avenir">Edit Profile</Typography>
        </Box>
      }
    >
      {content}
    </ChildrenLayout>
  );
}
