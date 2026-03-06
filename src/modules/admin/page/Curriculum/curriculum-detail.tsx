"use client";

import React from "react";
import { Box, Typography, IconButton, Collapse } from "@mui/material";
import { ButtonIcon } from "@/modules/shared/component/ButtonIcon";
import { useRouter } from "next/navigation";
import Image from "next/image";

import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";
import ChevronDownIcon from "@/modules/shared/assets/svgs/downIcon.svg";
import { Button } from "@/modules/shared/component/Button";
import { DashboardRoutes } from "@/routes/dashboard.routes";

interface SubjectAttachment {
  name: string;
  size: number;
  type: string;
}

interface Subject {
  id: string;
  name: string;
  description: string;
  attachments: SubjectAttachment[];
}

interface CurriculumDetailProps {
  curriculum: {
    id: string;
    title: string;
    classes: string[];
    academicYear: string;
    term: string;
    assignedStaff: string;
    startDate: string;
    endDate: string;
    description: string;
    subjects: Subject[];
    status: string;
  };
}

export function CurriculumDetail({ curriculum }: CurriculumDetailProps) {
  const router = useRouter();
  const [expandedSubjects, setExpandedSubjects] = React.useState<Set<string>>(new Set());

  const toggleSubjectExpand = (subjectId: string) => {
    setExpandedSubjects((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(subjectId)) {
        newSet.delete(subjectId);
      } else {
        newSet.add(subjectId);
      }
      return newSet;
    });
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const getFileTypeLabel = (type: string): string => {
    if (type === "application/pdf") return "PDF";
    if (type === "application/msword") return "DOC";
    if (type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
      return "DOCX";
    return "Unknown";
  };

  const getStatusBadge = (status: string) => {
    const base = "px-4 py-[3px] text-xs font-medium rounded-full";
    switch (status.toLowerCase()) {
      case "archived":
        return <span className={`${base} bg-badge-blue/15 text-badge-blue`}>Archived</span>;
      case "active":
        return <span className={`${base} bg-success-green/15 text-success-green`}>Active</span>;
      case "draft":
        return <span className={`${base} bg-badge-red/15 text-badge-red`}>Draft</span>;
      default:
        return status;
    }
  };

  return (
    <Box className="h-full p-5 pb-8 space-y-6">
      <Box className="flex items-center justify-between">
        <Box className="flex items-center gap-2">
          <ButtonIcon
            className="rounded-full !border !border-brandColor-active/20 !p-0 flex items-center justify-center"
            onClick={() => router.back()}
          >
            <Image src={LeftIcon || "/placeholder.svg"} alt="Back" />
          </ButtonIcon>
          <Box className="flex flex-col gap-1">
            <Typography className="!text-2xl !font-semibold !text-text-primary">
              {curriculum.title}
            </Typography>
            <Box className="flex items-center gap-2">{getStatusBadge(curriculum.status)}</Box>
          </Box>
        </Box>
        <Button
          className="!rounded-lg !px-8"
          onClick={() => router.push(`${DashboardRoutes.curriculum}/${curriculum.id}/edit`)}
        >
          Edit Curriculum
        </Button>
      </Box>

      <Box className="bg-white p-4 rounded-xl">
        <Box className="flex flex-col gap-4">
          {/* Classes */}
          <Box className="flex flex-col gap-1">
            <Typography className="!text-sm !font-medium !text-text-tertiary/70">
              Classes
            </Typography>
            <Typography className="!text-sm !text-text-primary">
              {curriculum.classes.join(", ")}
            </Typography>
          </Box>

          {/* Academic Year and Term */}
          <Box className="grid grid-cols-2 gap-4">
            <Box className="flex flex-col gap-1">
              <Typography className="!text-sm !font-medium !text-text-tertiary/70">
                Academic Year
              </Typography>
              <Typography className="!text-sm !text-text-primary">
                {curriculum.academicYear}
              </Typography>
            </Box>
            <Box className="flex flex-col gap-1">
              <Typography className="!text-sm !font-medium !text-text-tertiary/70">Term</Typography>
              <Typography className="!text-sm !text-text-primary">{curriculum.term}</Typography>
            </Box>
          </Box>

          {/* Assigned Staff */}
          <Box className="flex flex-col gap-1">
            <Typography className="!text-sm !font-medium !text-text-tertiary/70">
              Assigned Staff
            </Typography>
            <Typography className="!text-sm !text-text-primary">
              {curriculum.assignedStaff}
            </Typography>
          </Box>

          {/* Dates */}
          <Box className="grid grid-cols-2 gap-4">
            <Box className="flex flex-col gap-1">
              <Typography className="!text-sm !font-medium !text-text-tertiary/70">
                Start Date
              </Typography>
              <Typography className="!text-sm !text-text-primary">
                {curriculum.startDate}
              </Typography>
            </Box>
            <Box className="flex flex-col gap-1">
              <Typography className="!text-sm !font-medium !text-text-tertiary/70">
                End Date
              </Typography>
              <Typography className="!text-sm !text-text-primary">{curriculum.endDate}</Typography>
            </Box>
          </Box>

          {/* Description */}
          <Box className="flex flex-col gap-1">
            <Typography className="!text-sm !font-medium !text-text-tertiary/70">
              Description
            </Typography>
            <Typography className="!text-sm !text-text-primary">
              {curriculum.description}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box className="bg-white p-5 rounded-xl">
        <Box className="flex items-center justify-between mb-4">
          <Box className="flex flex-col gap-1">
            <Typography className="!text-sm !font-semibold !text-primary-dark">
              Subjects ({curriculum.subjects.length})
            </Typography>
            <Typography className="!text-xs !text-text-tertiary/70">
              Subjects included in this curriculum
            </Typography>
          </Box>
        </Box>

        {curriculum.subjects.length === 0 ? (
          <Box className="flex flex-col items-center justify-center py-12">
            <Typography className="!text-lg !font-medium !text-primary-lightGreen/30">
              No subjects added
            </Typography>
          </Box>
        ) : (
          <Box className="flex flex-col gap-3">
            {curriculum.subjects.map((subject) => {
              const isExpanded = expandedSubjects.has(subject.id);
              return (
                <Box
                  key={subject.id}
                  className="border border-border-input rounded-lg overflow-hidden"
                >
                  <Box className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                    <Box className="flex items-center gap-3 flex-1">
                      <Box className="flex flex-col flex-1">
                        <Typography className="!text-sm !font-semibold !text-text-tertiary">
                          {subject.name}
                        </Typography>
                        <Typography className="!text-xs !text-text-tertiary/70">
                          {subject.attachments.length} attachment
                          {subject.attachments.length !== 1 ? "s" : ""}
                        </Typography>
                      </Box>
                    </Box>
                    <IconButton
                      size="small"
                      onClick={() => toggleSubjectExpand(subject.id)}
                      className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    >
                      <ChevronDownIcon />
                    </IconButton>
                  </Box>

                  <Collapse in={isExpanded}>
                    <Box className="px-4 pb-4 pt-2 border-t border-border-input">
                      <Box className="flex flex-col gap-4 mt-4">
                        {/* Description */}
                        <Box>
                          <Typography className="!text-sm !font-semibold !text-primary-dark mb-2">
                            Description
                          </Typography>
                          <Typography className="!text-sm !text-gray-700">
                            {subject.description}
                          </Typography>
                        </Box>

                        {/* Attachments */}
                        {subject.attachments.length > 0 && (
                          <Box>
                            <Typography className="!text-sm !font-semibold !text-primary-dark mb-2">
                              Attachments
                            </Typography>
                            <Box className="grid grid-cols-2 gap-3">
                              {subject.attachments.map((attachment, index) => (
                                <Box
                                  key={index}
                                  className="flex items-center gap-3 p-3 border border-border-input rounded-lg bg-gray-50"
                                >
                                  <Box className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Typography className="!text-xs !font-semibold !text-blue-600">
                                      {getFileTypeLabel(attachment.type)}
                                    </Typography>
                                  </Box>
                                  <Box className="flex flex-col flex-1 min-w-0">
                                    <Typography className="!text-sm !font-medium !text-primary-text truncate">
                                      {attachment.name}
                                    </Typography>
                                    <Typography className="!text-xs !text-gray-500">
                                      {getFileTypeLabel(attachment.type)} •{" "}
                                      {formatFileSize(attachment.size)}
                                    </Typography>
                                  </Box>
                                </Box>
                              ))}
                            </Box>
                          </Box>
                        )}
                      </Box>
                    </Box>
                  </Collapse>
                </Box>
              );
            })}
          </Box>
        )}
      </Box>
    </Box>
  );
}
