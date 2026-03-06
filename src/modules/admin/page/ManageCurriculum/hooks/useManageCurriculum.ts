"use client";

import { useState } from "react";
import {
  LessonFormValues,
  initialValue,
  validationSchema,
  Subject,
  SubjectFormValues,
  subjectInitialValues,
  subjectValidationSchema,
  SubjectAttachment,
  MAX_ATTACHMENT_SIZE,
  MAX_ATTACHMENTS,
  ALLOWED_FILE_TYPES,
} from "../manageCurriculum.constants";
import { useFormValidator } from "@/utils/hooks/useFormValidator";
import { showToast } from "@/modules/shared/component/Toast";
import { useParams, useRouter } from "next/navigation";
import { DashboardRoutes } from "@/routes/dashboard.routes";

// import { DashboardRoutes } from "@/routes/dashboard.routes";
const useManageCurriculum = () => {
  const formInstance = useFormValidator<LessonFormValues>({
    validationSchema,
    defaultValues: initialValue as LessonFormValues,
    reValidateMode: "onChange",
  });
  const router = useRouter();
  const { control, setValue, getValues } = formInstance;
  const { curriculumId } = useParams();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(new Set());

  const handleSelectedClasses = (values: string[]) => {
    setSelectedCategories(values);
    setValue("classNames", values, { shouldValidate: true, shouldDirty: true });
  };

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

  const handleAddSubject = async () => {
    const isValid = await subjectFormInstance.trigger();
    if (!isValid) return;

    const formData = subjectFormInstance.getValues();
    const attachments: SubjectAttachment[] = formData.attachments.map((file) => ({
      file,
      name: file.name,
      size: file.size,
      type: file.type,
    }));

    const newSubject: Subject = {
      id: editingSubject?.id || `subject-${Date.now()}`,
      name: formData.name,
      description: formData.description,
      attachments,
    };

    const currentSubjects = getValues("subjects") || [];
    let updatedSubjects: Subject[];

    if (editingSubject) {
      updatedSubjects = currentSubjects.map((s) => (s.id === editingSubject.id ? newSubject : s));
    } else {
      updatedSubjects = [...currentSubjects, newSubject];
    }

    setValue("subjects", updatedSubjects, { shouldValidate: true, shouldDirty: true });
    closeSubjectModal();

    showToast({
      message: editingSubject ? "Subject updated successfully" : "Subject added successfully",
      severity: "success",
      duration: 3000,
    });
  };

  const handleDeleteSubject = (subjectId: string) => {
    const currentSubjects = getValues("subjects") || [];
    const updatedSubjects = currentSubjects.filter((s) => s.id !== subjectId);
    setValue("subjects", updatedSubjects, { shouldValidate: true, shouldDirty: true });
    setExpandedSubjects((prev) => {
      const newSet = new Set(prev);
      newSet.delete(subjectId);
      return newSet;
    });
    showToast({
      message: "Subject deleted successfully",
      severity: "success",
      duration: 3000,
    });
  };

  const handleSubjectFileUpload = (files: File[]) => {
    const currentFiles = subjectFormInstance.getValues("attachments") || [];
    const validFiles: File[] = [];

    for (const file of files) {
      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        showToast({
          message: `${file.name} is not a valid file type. Only PDF and DOC files are allowed.`,
          severity: "error",
          duration: 4000,
        });
        continue;
      }

      if (file.size > MAX_ATTACHMENT_SIZE) {
        showToast({
          message: `${file.name} exceeds the maximum file size of 3MB.`,
          severity: "error",
          duration: 4000,
        });
        continue;
      }

      if (currentFiles.length + validFiles.length >= MAX_ATTACHMENTS) {
        showToast({
          message: `Maximum ${MAX_ATTACHMENTS} attachments allowed.`,
          severity: "error",
          duration: 4000,
        });
        break;
      }

      validFiles.push(file);
    }

    if (validFiles.length > 0) {
      subjectFormInstance.setValue("attachments", [...currentFiles, ...validFiles], {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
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
      message: "Curriculum Created Successfully.",
      description: "You've successfully created a curriculum.",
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
    curriculumId,
    control,
    setValue,
    getValues,
    QualificationOptions,
    handleSubmit,
    handleSaveDraft,
    selectedCategories,
    setSelectedCategories: handleSelectedClasses,
    // Subjects
    subjects: getValues("subjects") || [],
    isSubjectModalOpen,
    openAddSubjectModal,
    openEditSubjectModal,
    closeSubjectModal,
    handleAddSubject,
    handleDeleteSubject,
    editingSubject,
    expandedSubjects,
    toggleSubjectExpand,
    // Subject form
    subjectControl: subjectFormInstance.control,
    subjectFormInstance,
    handleSubjectFileUpload,
    handleRemoveSubjectAttachment,
  };
};
export default useManageCurriculum;
