"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { showToast } from "@/modules/shared/component/Toast";

interface Classroom {
  id: string;
  name: string;
  ageRange: string;
  capacity: number;
  enrolled: number;
  staffAssigned: number;
  staffChildRatio: string;
  status: string;
}

interface Child {
  name: string;
  age: string;
  enrolled: string;
}

export const useClassroomDetail = (classId: string) => {
  const router = useRouter();
  const [classroom, setClassroom] = useState<Classroom | null>(null);
  const [enrolledChildren, setEnrolledChildren] = useState<Child[]>([]);
  const [deactivateModalOpen, setDeactivateModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  useEffect(() => {
    const mockClassroom: Classroom = {
      id: classId,
      name: "Grade 1",
      ageRange: "2-3 years",
      capacity: 15,
      enrolled: 12,
      staffAssigned: 2,
      staffChildRatio: "1:6",
      status: "Active",
    };

    const mockChildren: Child[] = [
      { name: "Kwame Nkrumah", age: "4 years", enrolled: "17 May, 2025" },
      { name: "Amina Diallo", age: "4 years", enrolled: "17 May, 2025" },
      { name: "Zuri Mwangi", age: "4 years", enrolled: "17 May, 2025" },
      { name: "Kofi Mensah", age: "4 years", enrolled: "17 May, 2025" },
      { name: "Fatoumata Sow", age: "4 years", enrolled: "17 May, 2025" },
      { name: "Juma Karanja", age: "4 years", enrolled: "17 May, 2025" },
      { name: "Nia Chikezie", age: "4 years", enrolled: "17 May, 2025" },
    ];

    setClassroom(mockClassroom);
    setEnrolledChildren(mockChildren);
  }, [classId]);

  const handleDeactivate = () => {
    showToast({
      message: "Classroom Deactivated",
      description: "The classroom has been successfully deactivated.",
      severity: "success",
      duration: 3000,
    });
    setDeactivateModalOpen(false);
    router.push(DashboardRoutes.classRooms);
  };

  const handleDelete = () => {
    showToast({
      message: "Classroom Deleted",
      description: "The classroom has been successfully deleted.",
      severity: "success",
      duration: 3000,
    });
    setDeleteModalOpen(false);
    router.push(DashboardRoutes.classRooms);
  };

  return {
    classroom,
    enrolledChildren,
    deactivateModalOpen,
    setDeactivateModalOpen,
    deleteModalOpen,
    setDeleteModalOpen,
    handleDeactivate,
    handleDelete,
  };
};
