"use client";

import { useState } from "react";

const useCurriculum = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("Filter");

  const curriculum = [
    {
      subject: "Numeracy Basics",
      classes: "Grade 3",
      name: "Kwame Nkrumah",
      phone: "+234 805 123 4567",
      address: "123 Elm St, Springfield, IL",
      status: "Archived",
    },
    {
      subject: "Literacy & Phonics",
      classes: "Grade 5",
      name: "Amina Diallo",
      phone: "+234 701 234 5678",
      address: "123 Elm St, Springfield, IL",
      status: "Active",
    },
    {
      subject: "STEAM for Early Years",
      classes: "Grade 2",
      name: "Thandiwe Moyo",
      phone: "+234 903 345 6789",
      address: "123 Elm St, Springfield, IL",
      status: "Active",
    },
    {
      subject: "Social Skills & Values",
      classes: "Grade 4",
      name: "Chinedu Okafor",
      phone: "+234 901 456 7890",
      address: "123 Elm St, Springfield, IL",
      status: "Draft",
    },
    {
      subject: "Numeracy Basics",
      classes: "Grade 1",
      name: "Fatoumata Sow",
      phone: "+234 802 567 8901",
      address: "123 Elm St, Springfield, IL",
      status: "Active",
    },
    {
      subject: "Literacy & Phonics",
      classes: "Grade 2",
      name: "Juma Mwanga",
      phone: "+234 704 678 9012",
      address: "123 Elm St, Springfield, IL",
      status: "Archived",
    },
    {
      subject: "Social Skills & Values",
      classes: "Grade 5",
      name: "Zuri Karanja",
      phone: "+234 906 789 0123",
      address: "123 Elm St, Springfield, IL",
      status: "Draft",
    },
    {
      subject: "STEAM for Early Years",
      classes: "Grade 2",
      name: "Juma Mwanga",
      phone: "+234 704 678 9012",
      address: "123 Elm St, Springfield, IL",
      status: "Archived",
    },
    {
      subject: "Social Skills & Values",
      classes: "Grade 3",
      name: "Chinedu Okafor",
      phone: "(555) 101-0104",
      address: "123 Elm St, Springfield, IL",
      status: "Active",
    },
    {
      subject: "Science",
      classes: "Grade 5",
      name: "Zuri Karanja",
      phone: "+234 906 789 0123",
      address: "123 Elm St, Springfield, IL",
      status: "Archived",
    },
    {
      subject: "Science",
      classes: "Grade 3",
      name: "Chinedu Okafor",
      phone: "(555) 101-0104",
      address: "123 Elm St, Springfield, IL",
      status: "Draft",
    },
  ];

  const classrooms = Array.from(new Set(curriculum.map((item) => item.classes))).sort();

  return {
    selectedFilter,
    setSelectedFilter,
    curriculum,
    classrooms,
  };
};

export default useCurriculum;
