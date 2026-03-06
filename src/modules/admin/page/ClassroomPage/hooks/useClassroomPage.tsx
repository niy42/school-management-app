"use client";

// import { USER_FILTER } from "@/modules/super-admin/constants";
import { useState } from "react";

const useClassroomPage = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("Filter");

  const classrooms = [
    {
      name: "Grade 1",
      age: "1-2 years",
      capacity: "18",
      student: "12",
      staff: "Mr. Abdi Hassan",
    },
    {
      name: "Grade 2",
      age: "3-4 years",
      capacity: "19",
      student: "12",
      staff: "Ms. Nia Mwanga",
    },
    {
      name: "Grade 3",
      age: "5-6 years",
      capacity: "20",
      student: "12",
      staff: "Mr. Juma Chibale",
    },
    {
      name: "Grade 4",
      age: "7-8 years",
      capacity: "21",
      student: "12",
      staff: "Ms. Leila Khamis",
    },
    {
      name: "Grade 5",
      age: "9-10 years",
      capacity: "22",
      student: "12",
      staff: "Mr. Tunde Ogunleye",
    },
    {
      name: "Grade 6",
      age: "11-12 years",
      capacity: "23",
      student: "12",
      staff: "Ms. Ayo Adebayo",
    },
    {
      name: "Grade 7",
      age: "13-14 years",
      capacity: "24",
      student: "12",
      staff: "Mr. Sefu Karanja",
    },
  ];

  return {
    selectedFilter,
    setSelectedFilter,
    classrooms,
  };
};

export default useClassroomPage;
