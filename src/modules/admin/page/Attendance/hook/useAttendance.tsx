/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { JSX, useState } from "react";
import EllipsesIcon from "@/modules/shared/assets/svgs/ellipses.svg";
import { IconButton } from "@mui/material";
import { useNavigation } from "@/utils/hooks/useNavigation";
import TableActionMenu from "@/modules/shared/component/TableActionMenu/tableActionMenu";

export type BaseRow = {
  id: 1;
  name: string;
  timeIn: string;
  timeOut: string;
  worked: string;
  reason: string;
  status: JSX.Element;
  action: JSX.Element;
};

export type GradeOption = {
  label: string;
  value: string;
  isActive: boolean;
};

export type GradeOptions = GradeOption[];
export type TeacherTableRow = BaseRow;
export type ChildrenTableRow = BaseRow;

export default function useAttendance() {
  const [gradeAnchorEl, setGradeAnchorEl] = useState<HTMLElement | null>(null);
  const [TimeAnchorEl, setTimeAnchorEl] = useState<HTMLElement | null>(null);
  const [ReportAnchorEl, setReportAnchorEl] = useState<HTMLElement | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const navigate = useNavigation();

  const handlePageChange = ({
    page,
    rowsPerPage: newRowsPerPage,
  }: {
    page: number;
    rowsPerPage: number;
  }) => {
    setCurrentPage(page);
    if (newRowsPerPage !== rowsPerPage) {
      setRowsPerPage(newRowsPerPage);
      setCurrentPage(1);
    }
  };

  const timeOptions = [
    { label: "Today", value: "Today" },
    { label: "Weekly", value: "Weekly" },
    { label: "Monthly", value: "Monthly" },
    { label: "Custom", value: "Custom" },
  ];

  const gradeOptions = [
    { label: "All Classrooms", value: "All Classrooms" },
    { label: "Pre K", value: "Pre K" },
    { label: "Grade 1", value: "Grade 1" },
    { label: "Grade 2", value: "Grade 2" },
    { label: "Grade 3", value: "Grade 3" },
  ];

  const reportOptions = [
    { label: "Children", value: "Children" },
    { label: "Teachers", value: "Teachers" },
  ];

  const [gradeFilters, setGradeFilters] = useState(
    gradeOptions.map((opt, index) => ({
      ...opt,
      isActive: index === 0,
    })),
  );

  const [timeFilters, setTimeFilters] = useState(
    timeOptions.map((opt, index) => ({
      ...opt,
      isActive: index === 0,
    })),
  );

  const [reportFilters, setReportFilters] = useState(
    reportOptions.map((opt, index) => ({
      ...opt,
      isActive: index === 0,
    })),
  );

  const [selectedGradeFilter, setSelectedGradeFilter] = useState(gradeOptions?.[0].label);
  const [selectedTimeFilter, setSelectedTimeFilter] = useState(timeOptions?.[0].label);
  const [selectedReportFilter, setSelectedReportFilter] = useState(reportOptions?.[0].label);

  const handleOpenGradeFilter = (event: React.MouseEvent<HTMLButtonElement>) => {
    setGradeAnchorEl(event.currentTarget);
  };

  const handleOpenTimeFilter = (event: React.MouseEvent<HTMLButtonElement>) => {
    setTimeAnchorEl(event.currentTarget);
  };

  const handleOpenReportFilter = (event: React.MouseEvent<HTMLButtonElement>) => {
    setReportAnchorEl(event.currentTarget);
  };

  const handleGradeFilterChange = (value: string) => {
    setSelectedGradeFilter(value);
    setGradeFilters((prev) =>
      prev.map((f) => ({
        ...f,
        isActive: f.value === value,
      })),
    );
  };

  const handleReportFilterChange = (value: string) => {
    setSelectedReportFilter(value);
    setReportFilters((prev) => prev?.map((f) => ({ ...f, isActive: f.value === value })));
  };

  const handleTimeFilterChange = (value: string) => {
    setSelectedTimeFilter(value);
    setTimeFilters((prev) =>
      prev.map((f) => ({
        ...f,
        isActive: f.value === value,
      })),
    );
  };

  const statusStyles: Record<string, string> = {
    present: "bg-[#E6FFF3] text-[#0A8A4C]",
    absent: "bg-[#FFE6E6] text-[#C74444]",
    late: "bg-[#FFF6DD] text-[#A88400]",
  };

  const StatusPill = ({ status }: { status: string }) => (
    <span className={`px-3 py-1 rounded-full text-xs ${statusStyles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );

  const IconTrigger = React.forwardRef<
    HTMLButtonElement,
    { onClick: (e: React.MouseEvent<HTMLElement, MouseEvent>) => void }
  >((props, ref) => (
    <IconButton ref={ref} onClick={props.onClick} size="small">
      <EllipsesIcon className="rotate-180 text-xs!" />
    </IconButton>
  ));
  IconTrigger.displayName = "IconTrigger";

  const transformData = (rows: any[]): BaseRow[] =>
    rows.map((item) => ({
      ...item,
      status: <StatusPill status={item.status} />,
      action: <span className="cursor-pointer">...</span>,
    }));

  const teacherRaw = [
    {
      id: 1,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 2,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 3,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      id: 4,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 5,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 6,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      id: 7,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 8,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 9,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      id: 10,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 11,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 12,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      id: 13,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 14,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 15,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      id: 16,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 17,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 18,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      id: 19,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 20,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 21,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      id: 22,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 23,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 24,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      id: 25,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 26,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 27,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      id: 28,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 29,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 30,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      id: 31,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 32,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 33,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      id: 34,
      name: "Mr Kwame Nkrumah",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      id: 35,
      name: "Mr Amina Diallo",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      id: 36,
      name: "Miss Thandiwe Moyo",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
  ];

  const childrenRaw = [
    {
      id: 1,
      name: "Adebola Johnson",
      timeIn: "08:10 AM",
      timeOut: "01:40 PM",
      reason: "-",
      status: "late",
    },
    {
      id: 2,
      name: "Zara Bello",
      timeIn: "N/A",
      timeOut: "01:40 PM",
      reason: "Unreported",
      status: "present",
    },
    {
      id: 3,
      name: "Ethan Chukwuma",
      timeIn: "09:05 AM",
      timeOut: "01:40 PM",
      reason: "Overslept",
      status: "absent",
    },
    {
      id: 4,
      name: "Adebola Johnson",
      timeIn: "08:10 AM",
      timeOut: "01:40 PM",
      reason: "-",
      status: "late",
    },
    {
      id: 5,
      name: "Zara Bello",
      timeIn: "N/A",
      timeOut: "01:40 PM",
      reason: "Unreported",
      status: "present",
    },
    {
      id: 6,
      name: "Ethan Chukwuma",
      timeIn: "09:05 AM",
      timeOut: "01:40 PM",
      reason: "Overslept",
      status: "absent",
    },
  ];

  const teacherDetail = [
    {
      date: "1 Jan 2025",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      date: "2 Jan 2025",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "-",
      reason: "Unreported",
      status: "absent",
    },
    {
      date: "3 Jan 2025",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Traffic",
      status: "late",
    },
    {
      date: "4 Jan 2025",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      worked: "8h 25m",
      reason: "-",
      status: "present",
    },
    {
      date: "5 Jan 2025",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      worked: "7h 30m",
      reason: "Unreported",
      status: "absent",
    },
  ];

  const childDetail = [
    {
      date: "1 Jan 2025",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      reason: "-",
      status: "present",
    },
    {
      date: "2 Jan 2025",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      reason: "Unreported",
      status: "absent",
    },
    {
      date: "3 Jan 2025",
      timeIn: "08:50 AM",
      timeOut: "02:20 PM",
      reason: "Traffic",
      status: "late",
    },
    {
      date: "4 Jan 2025",
      timeIn: "07:30 AM",
      timeOut: "02:20 PM",
      reason: "-",
      status: "present",
    },
    {
      date: "5 Jan 2025",
      timeIn: "N/A",
      timeOut: "02:20 PM",
      reason: "Unreported",
      status: "absent",
    },
  ];

  const teacherData = transformData(teacherRaw);
  const teacherDetailData = transformData(teacherDetail);
  const childrenData = transformData(childrenRaw);
  const childDetailData = transformData(childDetail);

  const transFormPaginatedData = (data: BaseRow[]) =>
    data?.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const buildPaginatedData = (
    data: BaseRow[],
    options?: {
      isChild?: boolean;
      isTeacher?: boolean;
      isChildDetail?: boolean;
      isTeacherDetail?: boolean;
    },
  ) =>
    data.map((t) => {
      const row: any = {};

      const type = options?.isChildDetail
        ? "childInfo"
        : options?.isTeacherDetail
          ? "teacherInfo"
          : options?.isChild
            ? "child"
            : "teacher";

      if (options?.isChildDetail || options?.isTeacherDetail) {
        row["Date"] = (t as any).date ?? "-";
      } else {
        row["Name"] = t.name ?? "-";
      }

      row["Time In"] = t.timeIn ?? "-";
      row["Time Out"] = t.timeOut ?? "-";

      if (!options?.isChild && !options?.isChildDetail) {
        row["Hours Worked"] = t.worked ?? "-";
      }

      row["Reason/Note"] = t.reason ?? "-";
      row["Status"] = t.status ?? "-";

      row["Action"] = <TableActionMenu t={t} type={type} options={options} />;

      return row;
    });

  const paginatedTeacherData = transFormPaginatedData(teacherData);
  const paginatedTeacherDetail = transFormPaginatedData(teacherDetailData);
  const paginatedChildrenData = transFormPaginatedData(childrenData);
  const paginatedChildDetail = transFormPaginatedData(childDetailData);

  const PaginatedTeacher_v2 = buildPaginatedData(paginatedTeacherData, { isChild: false });
  const PaginatedTeacherDetail_v2 = buildPaginatedData(paginatedTeacherDetail, {
    isTeacherDetail: true,
  });
  const PaginatedChildren_v2 = buildPaginatedData(paginatedChildrenData, { isChild: true });
  const PaginatedChildDetail_v2 = buildPaginatedData(paginatedChildDetail, { isChildDetail: true });

  return {
    currentPage,
    handlePageChange,
    gradeFilters,
    timeFilters,
    reportFilters,
    selectedGradeFilter,
    setSelectedGradeFilter,
    selectedReportFilter,
    setSelectedReportFilter,
    handleGradeFilterChange,
    selectedTimeFilter,
    setSelectedTimeFilter,
    handleTimeFilterChange,
    handleOpenGradeFilter,
    handleReportFilterChange,
    handleOpenTimeFilter,
    handleOpenReportFilter,
    teacherData,
    childrenData,
    gradeAnchorEl,
    ReportAnchorEl,
    setReportAnchorEl,
    setGradeAnchorEl,
    setTimeAnchorEl,
    TimeAnchorEl,
    PaginatedTeacher_v2,
    PaginatedChildren_v2,
    PaginatedTeacherDetail_v2,
    PaginatedChildDetail_v2,
    rowsPerPage,
    statusStyles,
    navigate,
    reportOptions,
    IconTrigger,
  };
}
