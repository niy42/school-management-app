/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import React, { useState } from "react";
import { useNavigation } from "@/utils/hooks/useNavigation";
import { RecordAttendanceModalTeacher } from "@/components/RecordAttendanceModal";
import useAttendance from "@/modules/admin/page/Attendance/hook/useAttendance";
import { ActionModal } from "@/modules/shared/component/ActionModalV2/actionModal";

interface Props {
  t: any;
  type: "teacher" | "child" | "teacherInfo" | "childInfo";
  options?: { isChild?: boolean };
}

const TableActionMenu: React.FC<Props> = ({ t, type, options }) => {
  const navigate = useNavigation();
  const { IconTrigger: iconTrigger } = useAttendance();
  const [openEditModal, setOpenEditModal] = useState(false);

  const isInfoPage = type === "teacherInfo" || type === "childInfo";

  const actions = [
    {
      label: isInfoPage ? "Edit" : "View",
      onClick: ({ push }: typeof navigate) => {
        if (isInfoPage) {
          setOpenEditModal(true);
        } else {
          push(`/admin/attendance/${t.id}/${options?.isChild ? "child" : "teacher"}`);
        }
      },
      icon: "",
    },
    {
      label: "Delete",
      onClick: ({ refresh }: any) => {
        console.log("Deleting user...: ", t.id);
        refresh();
      },
      icon: "",
    },
  ];

  return (
    <>
      <ActionModal
        actions={actions}
        classNames="items-start !gap-0 !p-4"
        width={160}
        customModalclassNames="!p-0"
        Iconcomponent={iconTrigger}
      />

      {openEditModal && type === "teacherInfo" ? (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <RecordAttendanceModalTeacher closeModal={() => setOpenEditModal(false)} />
        </div>
      ) : (
        openEditModal &&
        type === "childInfo" && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <div className="bg-white rounded-xl shadow-lg p-6 w-[400px]">
                <h3 className="text-lg font-semibold mb-3">Edit Record</h3>
                <p className="text-gray-500 mb-4">
                  Editing record for <strong>{t?.name || t?.id}</strong>
                </p>
                <div className="flex justify-end">
                  <button
                    onClick={() => setOpenEditModal(false)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </>
  );
};

export default TableActionMenu;
