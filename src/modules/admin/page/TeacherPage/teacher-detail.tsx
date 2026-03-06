"use client";

import type React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/modules/shared/component/Button";
import EditIcon from "@/modules/shared/assets/svgs/editIcon.svg";
import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";
import Image from "next/image";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import ConfirmModal from "@/components/ConfirmModal/confirmModal";
import WarnIcon from "@/modules/shared/assets/svgs/warnIcon.svg";
import TrashIcon from "@/modules/shared/assets/svgs/trashicon.svg";
import { useTeacherDetail } from "./hooks/useTeacherDetail";

export const TeacherDetail: React.FC = () => {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const {
    teacher,
    deactivateModalOpen,
    setDeactivateModalOpen,
    deleteModalOpen,
    setDeleteModalOpen,
    handleDeactivate,
    handleDelete,
  } = useTeacherDetail(id as string);

  if (!teacher) {
    return <div className="p-5">Teacher not found</div>;
  }

  return (
    <Box className="h-full p-5 space-y-6">
      <Box className="flex items-center justify-between">
        <Box className="flex items-center gap-3">
          <IconButton
            onClick={() => router.back()}
            className="rounded-full !border !border-brandColor-active/20 !p- flex items-center justify-center"
          >
            <Image src={LeftIcon || "/placeholder.svg"} alt="back" width={20} height={20} />
          </IconButton>
          <Box>
            <Typography className="!text-xl !font-semibold">{`${teacher.firstName} ${teacher.lastName}`}</Typography>
          </Box>
        </Box>
        <Button
          onClick={() => router.push(`${DashboardRoutes.teachers}/${id}/edit`)}
          className="!rounded-lg  !px-4"
          startIcon={<EditIcon />}
        >
          Edit Profile
        </Button>
      </Box>

      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
        <Box className="bg-white px-5 pb-6 py-4 space-y-6 h-full border border-brandColor-active/20 rounded-xl">
          <Typography className="!text-lg !font-bold pb-4 !text-primary-dark mb-4 border-b border-border-lightGray">
            General Information
          </Typography>
          <Box className="grid grid-cols-2 h-full gap-6 py-4">
            <Box className="grid grid-rows-7 space-y-6 h-full">
              <Box>
                <Typography className="!text-xs !text-gray-500 ">Email Address</Typography>
              </Box>
              <Box>
                <Typography className="!text-xs !text-gray-500 ">Phone Number</Typography>
              </Box>
              <Box>
                <Typography className="!text-xs !text-gray-500 ">Assigned Classroom</Typography>
              </Box>
              <Box>
                <Typography className="!text-xs !text-gray-500 ">Address</Typography>
              </Box>
              <Box>
                <Typography className="!text-xs !text-gray-500 ">Start Date</Typography>
              </Box>
              <Box>
                <Typography className="!text-xs !text-gray-500 ">Qualification</Typography>
              </Box>
              <Box>
                <Typography className="!text-xs !text-gray-500 ">Role</Typography>
              </Box>
            </Box>
            <Box className="grid grid-rows-7 h-full">
              <Box>
                <Typography className="!font-semibold !text-sm">{teacher.email}</Typography>
              </Box>
              <Box>
                <Typography className="!font-semibold !text-sm">{teacher.phone}</Typography>
              </Box>
              <Box>
                <Typography className="!font-semibold !text-sm">
                  {teacher.assignedClassroom || "N/A"}
                </Typography>
              </Box>
              <Box>
                <Typography className="!font-semibold !text-sm">{teacher.address}</Typography>
              </Box>
              <Box>
                <Typography className="!font-semibold !text-sm">{teacher.startDate}</Typography>
              </Box>
              <Box>
                <Typography className="!font-semibold !text-sm">{teacher.qualification}</Typography>
              </Box>
              <Box>
                <Typography className="!font-semibold !text-sm">{teacher.role}</Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {teacher.emergencyContact && (
          <Box className="bg-white px-5 pb-6 py-4 space-y-6 h-full border border-brandColor-active/20 rounded-xl">
            <Typography className="!text-lg !font-bold pb-4 !text-primary-dark mb-4 border-b border-border-lightGray">
              Emergency Contact
            </Typography>
            <Box className="grid grid-cols-2 h-full gap-6 py-4">
              <Box className="grid grid-rows-7 space-y-6 h-full">
                <Box>
                  <Typography className="!text-xs !text-gray-500 ">Name</Typography>
                </Box>
                <Box>
                  <Typography className="!text-xs !text-gray-500 ">Phone Number</Typography>
                </Box>
                <Box>
                  <Typography className="!text-xs !text-gray-500 ">Email Address</Typography>
                </Box>
                <Box>
                  <Typography className="!text-xs !text-gray-500 ">Relationship</Typography>
                </Box>
                <Box>
                  <Typography className="!text-xs !text-gray-500 ">Address</Typography>
                </Box>
              </Box>
              <Box className="grid grid-rows-7 h-full">
                <Box>
                  <Typography className="!font-semibold !text-sm">
                    {teacher.emergencyContact.name}
                  </Typography>
                </Box>
                <Box>
                  <Typography className="!font-semibold !text-sm">
                    {teacher.emergencyContact.phone}
                  </Typography>
                </Box>
                <Box>
                  <Typography className="!font-semibold !text-sm">
                    {teacher.emergencyContact.email || "N/A"}
                  </Typography>
                </Box>
                <Box>
                  <Typography className="!font-semibold !text-sm">
                    {teacher.emergencyContact.relationship}
                  </Typography>
                </Box>
                <Box>
                  <Typography className="!font-semibold !text-sm">
                    {teacher.emergencyContact.address}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        )}

        {/* Actions */}
        {/* <Box className="border-t pt-6 flex gap-3">
          <Button
            variant="outlined"
            onClick={() => setDeactivateModalOpen(true)}
            className="!text-yellow-600 !border-yellow-600"
          >
            Deactivate
          </Button>
          <Button
            variant="outlined"
            onClick={() => setDeleteModalOpen(true)}
            className="!text-red-600 !border-red-600"
          >
            Delete
          </Button>
        </Box> */}
      </Box>

      <ConfirmModal
        open={deactivateModalOpen}
        onClose={() => setDeactivateModalOpen(false)}
        onConfirm={handleDeactivate}
        icon={<WarnIcon />}
        title="Are you sure you want to deactivate this teacher?"
        description="You will be able to reactivate this teacher later."
        confirmLabel="Deactivate"
        cancelLabel="Cancel"
      />

      <ConfirmModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDelete}
        icon={<TrashIcon />}
        title="Are you sure you want to delete this teacher?"
        description="This action cannot be undone. Once deleted, all related data will be permanently removed."
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </Box>
  );
};

export default TeacherDetail;
