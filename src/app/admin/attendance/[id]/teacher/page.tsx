"use client";

import useAttendance from "@/modules/admin/page/Attendance/hook/useAttendance";
import ProfilePage from "@/modules/admin/page/Attendance/profilePage";
import { getHeaders } from "@/utils/helpers";
import { useParams } from "next/navigation";

const Page = () => {
  const { teacherData, PaginatedTeacherDetail_v2 } = useAttendance();
  const { id } = useParams();
  const selectedTeacher = teacherData?.find((item) => String(id) === String(item.id));
  const headers = getHeaders("detail");
  return (
    <ProfilePage
      // title="Teacher Profile"
      selectedItem={selectedTeacher}
      topCards={[
        { name: "Total Working Days", value: 65 },
        { name: "Present Days", value: 36 },
        { name: "Absent Days", value: 8 },
        { name: "Late Days", value: 10 },
        { name: "Days on Leave", value: 7 },
      ]}
      infoData={[
        { label: "Role", value: "Assistant Teacher" },
        { label: "Subject", value: "Mathematics" },
        { label: "Days Per Week", value: 5 },
        { label: "Documents", value: 3 },
      ]}
      tableHeaders={headers}
      tableData={PaginatedTeacherDetail_v2}
    />
  );
};

export default Page;
