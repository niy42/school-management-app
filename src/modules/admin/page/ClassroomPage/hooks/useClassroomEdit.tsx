/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useFormValidator } from "@/utils/hooks/useFormValidator";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { showToast } from "@/modules/shared/component/Toast";
import * as Yup from "yup";

interface EditClassroomProps {
  name: string;
  ageRange: string;
  capacity: number;
  status: string;
  description: string;
  leadTeacher: string;
  assistantTeacher: string;
}

const validationSchema = Yup.object().shape({
  name: Yup.string().required("Classroom name is required"),
  ageRange: Yup.string().required("Age range is required"),
  capacity: Yup.number().required("Capacity is required"),
});

const initialValue: EditClassroomProps = {
  name: "",
  ageRange: "",
  capacity: 0,
  status: "Active",
  description: "",
  leadTeacher: "",
  assistantTeacher: "",
};

export const useClassroomEdit = (classId: string) => {
  const router = useRouter();
  const [classroom, setClassroom] = useState<any>(null);

  const formInstance = useFormValidator<EditClassroomProps>({
    validationSchema,
    defaultValues: initialValue,
    reValidateMode: "onChange",
  });

  const { control, setValue } = formInstance;

  useEffect(() => {
    const mockClassroom = {
      name: "Grade 1",
      ageRange: "2-3 years",
      capacity: 15,
      status: "Active",
      description: "Little Explorers classroom for ages 2-3",
      leadTeacher: "Miss Nehemiah Sarah",
      assistantTeacher: "Mr. John Doe",
    };

    setClassroom(mockClassroom);

    Object.entries(mockClassroom).forEach(([key, value]) => {
      setValue(key as keyof EditClassroomProps, value as any);
    });
  }, [classId, setValue]);

  const handleSubmit = async () => {
    const isValid = await formInstance.trigger();
    if (!isValid) return;

    showToast({
      message: "Classroom Updated Successfully",
      description: "The classroom information has been updated.",
      severity: "success",
      duration: 4000,
    });
    router.push(`${DashboardRoutes.classRooms}`);
  };

  return {
    ...formInstance,
    control,
    classroom,
    handleSubmit,
  };
};
