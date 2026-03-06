import { CurriculumDetail } from "@/modules/admin/page/Curriculum/curriculum-detail";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CurriculumViewPage({ params }: PageProps) {
  const { id } = await params;

  const mockCurriculum = {
    id: id,
    title: "Grade 1 Core Curriculum",
    classes: ["Grade 1 (Age 6-7)"],
    academicYear: "2024/2025",
    term: "First Term",
    assignedStaff: "Mrs Sarah Johnson",
    startDate: "01 September, 2024",
    endDate: "15 December, 2024",
    description:
      "Comprehensive curriculum designed for Grade 1 students focusing on fundamental literacy and numeracy skills.",
    subjects: [
      {
        id: "subject-1",
        name: "English Language",
        description: "Basic reading, writing, and communication skills",
        attachments: [{ name: "English Syllabus.pdf", size: 1024000, type: "application/pdf" }],
      },
      {
        id: "subject-2",
        name: "Mathematics",
        description: "Numbers, basic arithmetic, and problem-solving",
        attachments: [
          {
            name: "Math Curriculum.docx",
            size: 512000,
            type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          },
        ],
      },
    ],
    status: "active",
  };

  return <CurriculumDetail curriculum={mockCurriculum} />;
}
