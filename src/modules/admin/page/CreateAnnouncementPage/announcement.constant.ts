/* eslint-disable @typescript-eslint/no-explicit-any */

import * as Yup from "yup";

export interface AnnouncementProps {
  title: string;
  content: object;
}

export const initialValue: AnnouncementProps = {
  title: "",
  content: {},
};

export const validationSchema = Yup.object().shape({
  title: Yup.string().required("Announcement title is required"),
  content: Yup.mixed().required("Announcement content is required"),
});
