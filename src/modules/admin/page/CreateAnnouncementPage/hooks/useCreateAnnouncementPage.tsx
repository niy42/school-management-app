"use client";

import { useState } from "react";

import { useFormValidator } from "@/utils/hooks/useFormValidator";
import { showToast } from "@/modules/shared/component/Toast";
import { useRouter } from "next/navigation";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import {
  Subject,
  SubjectFormValues,
  subjectInitialValues,
  subjectValidationSchema,
} from "@/modules/admin/page/ManageCurriculum/manageCurriculum.constants";
import { AnnouncementProps, initialValue, validationSchema } from "../announcement.constant";

// import { DashboardRoutes } from "@/routes/dashboard.routes";
const useCreateAnnouncementPage = () => {
  const formInstance = useFormValidator<AnnouncementProps>({
    validationSchema,
    defaultValues: initialValue as AnnouncementProps,
    reValidateMode: "onChange",
  });
  const router = useRouter();
  const { control, setValue, getValues } = formInstance;
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(new Set());

  //   const handleSelectedClasses = (values: string[]) => {
  //     setSelectedCategories(values);
  //     setValue("classNames", values, { shouldValidate: true, shouldDirty: true });
  //   };

  const subjectFormInstance = useFormValidator<SubjectFormValues>({
    validationSchema: subjectValidationSchema,
    defaultValues: subjectInitialValues,
    reValidateMode: "onChange",
  });

  const toggleSubjectExpand = (subjectId: string) => {
    setExpandedSubjects((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(subjectId)) {
        newSet.delete(subjectId);
      } else {
        newSet.add(subjectId);
      }
      return newSet;
    });
  };

  const openAddSubjectModal = () => {
    setEditingSubject(null);
    subjectFormInstance.reset();
    setIsSubjectModalOpen(true);
  };

  const openEditSubjectModal = (subject: Subject) => {
    setEditingSubject(subject);
    subjectFormInstance.reset({
      name: subject.name,
      description: subject.description,
      attachments: [],
    });
    setIsSubjectModalOpen(true);
  };

  const closeSubjectModal = () => {
    setIsSubjectModalOpen(false);
    setEditingSubject(null);
    subjectFormInstance.reset();
  };

  const handleRemoveSubjectAttachment = (index: number) => {
    const currentFiles = subjectFormInstance.getValues("attachments") || [];
    const updatedFiles = currentFiles.filter((_, i) => i !== index);
    subjectFormInstance.setValue("attachments", updatedFiles, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const QualificationOptions = [
    "NCE (Nigeria Certificate in Education)",
    "B.Ed (Bachelor of Education)",
    "B.Sc (Ed) - Bachelor of Science in Education",
    "B.A (Ed) - Bachelor of Arts in Education",
    "Scheduled",
    "M.Ed (Master of Education)",
    "Suspended",
    "PGDE (Postgraduate Diploma in Education)",
    "PhD (Doctor of Philosophy in Education)",
    "B.Sc (Bachelor of Science)",
    "B.A (Bachelor of Arts)",
    "Special Education Certificate",
    "Child Psychology Diploma",
    "B.Mus (Bachelor of Music)",
    "B.Fine Arts / B.A (Fine Arts)",
    "Others",
  ];

  const handleSubmit = async () => {
    // const isValid = await formInstance.trigger();
    // if (!isValid) return;
    const formData = formInstance.getValues();
    console.log("Submitted Data:", formData);
    showToast({
      message: "Announcement Created Successfully.",
      description: "You've successfully created an announcement.",
      severity: "success",
      duration: 5000,
    });
    router.push(DashboardRoutes.announcement);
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
    getValues,
    QualificationOptions,
    handleSubmit,
    handleSaveDraft,
    selectedCategories,
    // setSelectedCategories: handleSelectedClasses,
    // Subjects

    isSubjectModalOpen,
    openAddSubjectModal,
    openEditSubjectModal,
    closeSubjectModal,
    editingSubject,
    expandedSubjects,
    toggleSubjectExpand,
    // Subject form
    subjectControl: subjectFormInstance.control,
    subjectFormInstance,

    handleRemoveSubjectAttachment,
  };
};
export default useCreateAnnouncementPage;
