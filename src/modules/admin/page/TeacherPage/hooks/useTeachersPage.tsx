"use client";

// import { USER_FILTER } from "@/modules/super-admin/constants";
import { useState } from "react";

const useTeachersPage = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("Filter");

  const teachers = [
    {
      name: "Kwame Nkrumah",
      subject: "English Literature",
      classes: "Grade 3",
      phone: "+234 805 123 4567",
      address: "123 Elm St, Springfield, IL",
    },
    {
      name: "Amina Diallo",
      subject: "History",
      classes: "Grade 5",
      phone: "+234 701 234 5678",
      address: "123 Elm St, Springfield, IL",
    },
    {
      name: "Thandiwe Moyo",
      subject: "Math",
      classes: "Grade 2",
      phone: "+234 903 345 6789",
      address: "123 Elm St, Springfield, IL",
    },
    {
      name: "Chinedu Okafor",
      subject: "Science",
      classes: "Grade 4",
      phone: "+234 901 456 7890",
      address: "123 Elm St, Springfield, IL",
    },
    {
      name: "Fatoumata Sow",
      subject: "Science",
      classes: "Grade 1",
      phone: "+234 802 567 8901",
      address: "123 Elm St, Springfield, IL",
    },
    {
      name: "Juma Mwanga",
      subject: "Science",
      classes: "Grade 2",
      phone: "+234 704 678 9012",
      address: "123 Elm St, Springfield, IL",
    },
    {
      name: "Zuri Karanja",
      subject: "Science",
      classes: "Grade 5",
      phone: "+234 906 789 0123",
      address: "123 Elm St, Springfield, IL",
    },
    {
      name: "Juma Mwanga",
      subject: "Science",
      classes: "Grade 2",
      phone: "+234 704 678 9012",
      address: "123 Elm St, Springfield, IL",
    },
    {
      name: "Chinedu Okafor",
      subject: "Science",
      classes: "Grade 3",
      phone: "(555) 101-0104",
      address: "123 Elm St, Springfield, IL",
    },
    {
      name: "Zuri Karanja",
      subject: "Science",
      classes: "Grade 5",
      phone: "+234 906 789 0123",
      address: "123 Elm St, Springfield, IL",
    },

    {
      name: "Chinedu Okafor",
      subject: "Science",
      classes: "Grade 3",
      phone: "(555) 101-0104",
      address: "123 Elm St, Springfield, IL",
    },
  ];

  return {
    selectedFilter,
    setSelectedFilter,
    teachers,
  };
};

export default useTeachersPage;
