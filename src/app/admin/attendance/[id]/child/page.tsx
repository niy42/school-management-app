"use client";

import useAttendance from "@/modules/admin/page/Attendance/hook/useAttendance";
import ProfilePage from "@/modules/admin/page/Attendance/profilePage";
import { getHeaders } from "@/utils/helpers";
import { useParams } from "next/navigation";

const Page = () => {
  const { childrenData, PaginatedChildDetail_v2 } = useAttendance();
  const childId = useParams();

  const selectedChild = childrenData?.find((item) => String(item.id) === String(childId.id));
  const headers = getHeaders("childInfo");
  return (
    <ProfilePage
      // title="Child Profile"
      selectedItem={selectedChild}
      topCards={[
        { name: "Total School Days", value: 65 },
        { name: "Present Days", value: 36 },
        { name: "Absent Days", value: 8 },
        { name: "Late Days", value: 10 },
        { name: "Excused Days", value: 7 },
      ]}
      infoData={[
        { label: "Parents/Guardian", value: "Primary 2" },
        { label: "Class", value: 7 },
        { label: "Age", value: "Mr. Doe" },
        { label: "Admission number", value: "STU2025001" },
      ]}
      tableHeaders={headers}
      tableData={PaginatedChildDetail_v2}
    />
  );
};
export default Page;
