"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { showToast } from "@/modules/shared/component/Toast";

export const useChildDetail = (childId: string) => {
  const router = useRouter();
  const [deactivateModalOpen, setDeactivateModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const childName = "Sarah Johnson";

  const handleDeactivate = () => {
    showToast({
      message: "Child Deactivated",
      description: "The child has been successfully deactivated.",
      severity: "success",
      duration: 3000,
    });
    setDeactivateModalOpen(false);
    router.push(DashboardRoutes.children);
  };

  const handleDelete = () => {
    showToast({
      message: "Child Deleted",
      description: "The child has been successfully deleted.",
      severity: "success",
      duration: 3000,
    });
    setDeleteModalOpen(false);
    router.push(DashboardRoutes.children);
  };

  return {
    childName,
    deactivateModalOpen,
    setDeactivateModalOpen,
    deleteModalOpen,
    setDeleteModalOpen,
    handleDeactivate,
    handleDelete,
  };
};
