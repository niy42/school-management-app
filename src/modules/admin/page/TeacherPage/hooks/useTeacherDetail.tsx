"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { showToast } from "@/modules/shared/component/Toast";

interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  assignedClassroom?: string;
  address: string;
  startDate: string;
  qualification: string;
  role: string;
  emergencyContact?: {
    name: string;
    phone: string;
    email: string;
    relationship: string;
    address: string;
  };
}

export const useTeacherDetail = (teacherId: string) => {
  const router = useRouter();
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [deactivateModalOpen, setDeactivateModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  useEffect(() => {
    const mockTeacher: Teacher = {
      id: teacherId,
      firstName: "Miss",
      lastName: "Nehemiah Sarah",
      email: "nehemiah_sarah@gmail.com",
      phone: "+234 812 345 6789",
      assignedClassroom: "Grade 3",
      address: "123 Maple Street, Springfield, Abuja",
      startDate: "03 January, 2004",
      qualification: "NCE (Nigeria Certificate in Nigeria)",
      role: "Assistant Teacher",
      emergencyContact: {
        name: "Elizabeth Johnson",
        phone: "+234 812 345 6789",
        email: "elixabeth.johnson@gmail.com",
        relationship: "Mother",
        address: "123 Maple Street, Springfield, Abuja",
      },
    };
    setTeacher(mockTeacher);
  }, [teacherId]);

  const handleDeactivate = () => {
    showToast({
      message: "Teacher Deactivated",
      description: "The teacher has been successfully deactivated.",
      severity: "success",
      duration: 3000,
    });
    setDeactivateModalOpen(false);
    router.push(DashboardRoutes.teachers);
  };

  const handleDelete = () => {
    showToast({
      message: "Teacher Deleted",
      description: "The teacher has been successfully deleted.",
      severity: "success",
      duration: 3000,
    });
    setDeleteModalOpen(false);
    router.push(DashboardRoutes.teachers);
  };

  return {
    teacher,
    deactivateModalOpen,
    setDeactivateModalOpen,
    deleteModalOpen,
    setDeleteModalOpen,
    handleDeactivate,
    handleDelete,
  };
};
