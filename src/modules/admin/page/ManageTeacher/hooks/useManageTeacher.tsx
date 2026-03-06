/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useFormValidator } from "@/utils/hooks/useFormValidator";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { showToast } from "@/modules/shared/component/Toast";
import { type TeacherProps, initialValue, validationSchema } from "../teacher.constant";

const useManageTeacher = () => {
  const router = useRouter();
  const params = useParams();
  const teacherId = params?.id as string | undefined;
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const formInstance = useFormValidator<TeacherProps>({
    validationSchema,
    defaultValues: initialValue as TeacherProps,
    reValidateMode: "onChange",
  });

  const { control, setValue } = formInstance;

  useEffect(() => {
    if (teacherId) {
      // Mock teacher data - replace with API call
      const mockTeacher: TeacherProps = {
        title: "Miss",
        firstName: "Nehemiah",
        lastName: "Sarah",
        email: "nehemiah_sarah@gmail.com",
        phone: "+234 812 345 6789",
        qualifications: "NCE (Nigeria Certificate in Education)",
        role: "Assistant Teacher",
        address: "123 Maple Street, Springfield, Abuja",
        startDate: "2004-01-03",
        emergencyTitle: "Mrs",
        emergencyFirstName: "Elizabeth",
        emergencyLastName: "Johnson",
        emergencyRelationship: "Mother",
        emergencyPhone: "+234 812 345 6789",
        emergencyEmail: "elizabeth.johnson@gmail.com",
        emergencyAddress: "123 Maple Street, Springfield, Abuja",
        notes: "",
      };

      Object.entries(mockTeacher).forEach(([key, value]) => {
        setValue(key as keyof TeacherProps, value as any);
      });
    }
  }, [teacherId, setValue]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    const isValid = await formInstance.trigger();
    if (!isValid) return;

    const formData = formInstance.getValues();
    console.log("Submitted Data:", formData);

    const actionText = teacherId ? "Updated" : "Added";
    showToast({
      message: `Teacher ${actionText} Successfully`,
      description: `You've successfully ${teacherId ? "updated" : "added"} a teacher to your school record.`,
      severity: "success",
      duration: 5000,
    });
    router.push(DashboardRoutes.teachers);
  };

  const handleSaveDraft = async () => {
    const formData = formInstance.getValues();
    console.log("Draft Saved:", formData);
    showToast({
      message: "Draft saved successfully.",
      severity: "success",
      duration: 3000,
    });
  };

  return {
    ...formInstance,
    control,
    setValue,
    teacherId,
    selectedImage,
    handleImageUpload,
    handleSubmit,
    handleSaveDraft,
  };
};

export default useManageTeacher;
