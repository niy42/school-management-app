"use client";

import { ScheduleTourModal } from "@/components/ScheduleTourModal";
import { RecordAttendanceModalTeacher } from "@/components/RecordAttendanceModal";
import { AnnouncementDetailModal } from "@/modules/admin/component/AnnouncementDetailModal";
import QuestionAddModal from "@/modules/admin/component/TourModals/QuestionAddModal";
import QuestionNameModal from "@/modules/admin/component/TourModals/QuestionNameModal";
import QuestionEmailModal from "@/modules/admin/component/TourModals/QuestionEmailModal";
import QuestionShortTextModal from "@/modules/admin/component/TourModals/QuestionShortTextModal";
import QuestionLongTextModal from "@/modules/admin/component/TourModals/QuestionLongTextModal";
import QuestionPhoneModal from "@/modules/admin/component/TourModals/QuestionPhoneModal";
import QuestionMultipleEmailsModal from "@/modules/admin/component/TourModals/QuestionMultipleEmailsModal";
import CancelTourModal from "@/modules/admin/component/EventModal/CancelTourModal";
import RescheduleTourModal from "@/modules/admin/component/EventModal/RescheduleTourModal";
import { ReactNode } from "react";

export interface ModalRouteProps {
  component: ReactNode;
  className?: string;
  hasCloseIcon?: boolean;
  isKeepOpen?: boolean;
}

export enum ModalRoute {
  announcement = "announcement",
  announcementDetail = "announcement-detail",
  scheduleTour = "schedule-tour",
  questionAdd = "question-add",
  questionName = "question-name",
  questionEmail = "question-email",
  questionPhone = "question-phone",
  questionShortText = "question-short-text",
  questionLongText = "question-long-text",
  questionMultipleEmails = "question-multiple-emails",
  cancelTour = "cancel-tour",
  rescheduleTour = "reschedule-tour",
  recordAttendance = "record-attendance",
}

export const modalLayouts: { [key: string]: ModalRouteProps } = {
  // [ModalRoute.announcement]: {
  //   component: <CreateAnnouncementModal  />,
  // },
  [ModalRoute.announcementDetail]: {
    component: <AnnouncementDetailModal />,
  },
  [ModalRoute.scheduleTour]: {
    component: <ScheduleTourModal />,
  },
  [ModalRoute.questionAdd]: {
    component: <QuestionAddModal />,
  },
  [ModalRoute.questionName]: {
    component: <QuestionNameModal />,
  },
  [ModalRoute.questionEmail]: {
    component: <QuestionEmailModal />,
  },
  [ModalRoute.questionPhone]: {
    component: <QuestionPhoneModal />,
  },
  [ModalRoute.questionShortText]: {
    component: <QuestionShortTextModal />,
  },
  [ModalRoute.questionLongText]: {
    component: <QuestionLongTextModal />,
  },
  [ModalRoute.questionMultipleEmails]: {
    component: <QuestionMultipleEmailsModal />,
  },
  [ModalRoute.cancelTour]: {
    component: <CancelTourModal />,
  },
  [ModalRoute.rescheduleTour]: {
    component: <RescheduleTourModal />,
  },
  [ModalRoute.recordAttendance]: {
    component: <RecordAttendanceModalTeacher />,
  },
};
