import * as Yup from "yup";

export const lessonDuration = [
  "5 minutes",
  "10 minutes",
  "15 minutes",
  "20 minutes",
  "25 minutes",
  "30 minutes",
  "35 minutes",
  "40 minutes",
  "45 minutes",
  "50 minutes",
  "55 minutes",
  "60 minutes",
];

export const classOptions = [
  "Toddlers (Age 2-3)",
  "Pre K (Age 4-5)",
  "Grade 1 (Age 6-7)",
  "Grade 2 (Age 8-9)",
  "Grade 3 (Age 10-11)",
];

export const lessonSubjects = ["English", "Mathematics", "Sciences", "Literature"];

export const terms = ["First Term", "Second Term", "Third Term"];

export const academicYear = ["2024/2025", "2025/2026", "2026/2027", "2027/2028"];

export const assignedStaff = [
  "Mrs Sarah Johnson",
  "Mrs Sarah Johnson",
  "Mrs Sarah Johnson",
  "Mrs Sarah Johnson",
  "Mrs Sarah Johnson",
  "Mrs Sarah Johnson",
];

export interface SubjectAttachment {
  file: File;
  name: string;
  size: number;
  type: string;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  attachments: SubjectAttachment[];
}

export interface SubjectFormValues {
  name: string;
  description: string;
  attachments: File[];
}

export const subjectInitialValues: SubjectFormValues = {
  name: "",
  description: "",
  attachments: [],
};

export const subjectValidationSchema = Yup.object({
  name: Yup.string().required("Subject name is required"),
  description: Yup.string().required("Description is required"),
  attachments: Yup.array().max(5, "Maximum 5 attachments allowed").of(Yup.mixed<File>()),
});

export const MAX_ATTACHMENT_SIZE = 3 * 1024 * 1024; // 3MB in bytes
export const MAX_ATTACHMENTS = 5;
export const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export interface LessonFormValues {
  lesson_title: string;
  subject: string;
  duration: string;
  classNames: string[];
  startDate: string | Date | null;
  endDate: string | Date | null;
  description: string;
  attachments: File[];
  subjects: Subject[];
}

export const initialValue: LessonFormValues = {
  lesson_title: "",
  subject: "",
  duration: "",
  classNames: [],
  startDate: null,
  endDate: null,
  description: "",
  attachments: [],
  subjects: [],
};

export const validationSchema = Yup.object({
  lesson_title: Yup.string().required("Lesson title is required"),
  subject: Yup.string().required("Lesson subject is required"),
  duration: Yup.string().required("Lesson duration is required"),
  classNames: Yup.array().of(Yup.string()).min(1, "Select at least one class"),
  startDate: Yup.mixed().required("Start date is required"),
  endDate: Yup.mixed().required("End date is required"),
  description: Yup.string().required("Description is required"),
  attachments: Yup.array().of(Yup.mixed()),
  subjects: Yup.array().of(Yup.object<Subject>()).min(1, "At least one subject is required"),
});
