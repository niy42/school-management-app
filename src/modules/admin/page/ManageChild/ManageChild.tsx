"use client";

import { ChildDocumentUpload } from "@/modules/admin/page/ManageChild/ChildDocumentUpload";
import { ChildParentForm } from "@/modules/admin/page/ManageChild/ChildParentForm/ChildParentForm";
import { ChildProfileForm } from "@/modules/admin/page/ManageChild/ChildProfileForm";
import ManageChildLayout from "@/layout/Shared/manageChildLayout";
import { ChildrenLayout } from "@/layout/Shared/childrenLayout";
import { useParams, usePathname, useRouter } from "next/navigation";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { AddChildPage } from "@/modules/admin/page/Children/addChild";
import { showToast } from "@/modules/shared/component/Toast/toast";

export const ManageChild = () => {
  const router = useRouter();
  const pathname = usePathname();
  const isEdit = pathname.includes("edit");
  const { tab } = useParams();

  let content: React.ReactNode;
  switch (tab) {
    case "profile":
      content = <AddChildPage />;
      break;
    case "parent":
      content = <ChildParentForm />;
      break;
    case "documents":
      content = <ChildDocumentUpload />;
      break;
    default:
      content = <ChildProfileForm />;
      break;
  }

  return (
    <ChildrenLayout
      title={isEdit ? "Edit Child Profile" : "Add Child"}
      onNext={() => {
        showToast({
          message: "Child Added Successfully.",
          description: "You’ve successfully added a child to your school record.",
          severity: "success",
        });
        router.push(`${DashboardRoutes.children}`);
      }}
    >
      {content}
    </ChildrenLayout>
  );
};
