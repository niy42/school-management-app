"use client";
import React, { useRef, useState } from "react";
import { Typography, Box } from "@mui/material";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/modules/shared/component/Button";
import PlusIcon from "@/modules/shared/assets/svgs/plus-icon.svg";
import { ActionModal } from "@/modules/shared/component/ActionModal/actionModal";
import { candidateOptions, statusOptions } from "@/constants";
import ArrowDown from "@/modules/shared/assets/svgs/caretDown.svg";

interface LessonLayoutProps {
  children?: React.ReactNode;
}

export default function LessonLayout({ children }: LessonLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const classroomButtonRef = useRef<HTMLButtonElement>(null);
  const statusButtonRef = useRef<HTMLButtonElement>(null);

  const [candidateValue, setCandidateValue] = useState<string | number>(
    candidateOptions?.[0].label,
  );

  const [statusValue, setStatusValue] = useState<string | number>(statusOptions?.[0]);

  const isCreateCurriculum = pathname?.includes("/admin/learning/curriculum/create");
  const isCreateAssessment = pathname?.includes("/admin/learning/assessments/add");
  const isEditAssessment =
    pathname?.includes("/admin/learning/assessments/") && pathname?.includes("/edit");
  const isViewAssessment = pathname?.includes("/admin/learning/assessments/") && !isEditAssessment;
  const isGradeAssessment =
    pathname?.includes("/admin/learning/assessments/") && pathname?.includes("/grade");
  const isEditCurriculum =
    pathname?.includes("/admin/learning/curriculum/") && pathname?.includes("/edit");
  const isViewCurriculum = pathname?.includes("/admin/learning/curriculum/") && !isEditCurriculum;
  const isCurriculum = pathname?.includes("/admin/learning/curriculum");
  const isAssessments = pathname?.includes("/admin/learning/assessments");
  const isResults = pathname?.includes("/admin/learning/results");
  const isEditResults =
    pathname?.includes("/admin/learning/results/") && pathname?.includes("/edit");
  const isViewResults = pathname?.includes("/admin/learning/results/") && !isEditResults;

  if (
    isCreateCurriculum ||
    isCreateAssessment ||
    isEditCurriculum ||
    isViewCurriculum ||
    isEditAssessment ||
    isViewAssessment ||
    isGradeAssessment ||
    isEditResults ||
    isViewResults
  ) {
    // Render create pages without the Learning layout (no header/tabs)
    return <>{children}</>;
  }

  return (
    <Box className="h-full p-5 space-y-6">
      {/* Header with dynamic right-side controls */}
      <Box className="flex items-center justify-between">
        <Typography className="!text-2xl !font-semibold">Learnings</Typography>

        <Box className="flex items-center gap-2">
          {(isCurriculum || isAssessments || isResults) && (
            <>
              <Button
                ref={classroomButtonRef}
                isRounded={false}
                className="flex gap-2 items-center !rounded-lg !border !border-[#D0D5DD] !text-[#022F2F]  !bg-transparent"
                style={{ position: "relative" }}
              >
                <Typography className="!text-base font-avenir !font-medium "></Typography>{" "}
                {candidateValue}
                <ArrowDown />
              </Button>
              <ActionModal
                actions={candidateOptions.map(({ ...option }) => ({
                  ...option,
                  onClick: () => setCandidateValue(option.label),
                }))}
                classNames="items-center !gap-0 !p-1 -2"
                customModalclassNames="!p-0"
                // width="100%"
                externalTrigger={classroomButtonRef}
              />
            </>
          )}
          {isCurriculum && (
            <Button
              className="!rounded-lg"
              startIcon={<PlusIcon />}
              onClick={() => router.push("/admin/learning/curriculum/create")}
            >
              Create Curriculum
            </Button>
          )}
          {isAssessments && (
            <Button
              className="!rounded-lg"
              startIcon={<PlusIcon />}
              onClick={() => router.push("/admin/learning/assessments/add")}
            >
              Create Assessment
            </Button>
          )}
          {isResults && (
            <>
              <Button
                ref={statusButtonRef}
                isRounded={false}
                className="flex gap-2 items-center !rounded-lg !border !border-[#D0D5DD] !text-[#022F2F]  !bg-transparent"
                style={{ position: "relative" }}
              >
                <Typography className="!text-base font-avenir !font-medium "></Typography>{" "}
                {statusValue}
                <ArrowDown />
              </Button>
              {/* <ActionModal
                actions={statusOptions.map(() => ({

                  onClick: () => setStatusValue(),
                }))}
                classNames="items-center !gap-0 !p-1 -2"
                customModalclassNames="!p-0"
                // width="100%"
                externalTrigger={classroomButtonRef}
              /> */}
            </>
          )}
        </Box>
      </Box>

      {/* Tabs */}
      <Box className="flex items-center gap-2 !border-b !border-border-lighten w-full">
        {[
          { href: "/admin/learning/curriculum", label: "Curriculum" },
          { href: "/admin/learning/assessments", label: "Assessments" },
          { href: "/admin/learning/results", label: "Results" },
        ].map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`!text-sm !font-normal pb-2 px-3 ${
                active
                  ? " !font-medium !border-b !border-brandColor-active !text-brandColor-active"
                  : "text-[#475467]"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </Box>

      {children}
    </Box>
  );
}
