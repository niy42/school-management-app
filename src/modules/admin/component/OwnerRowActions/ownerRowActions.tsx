"use client";

import React, { useState } from "react";
import Popover from "@mui/material/Popover";
import { ButtonIcon } from "../../../shared/component/ButtonIcon";
import EllipsesIcon from "@/modules/shared/assets/svgs/ellipses.svg";
import { Box } from "@mui/material";

type ActionProps = {
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onAccept?: () => void;
  onReschedule?: () => void;
  onCancel?: () => void;
  onWithdraw?: () => void;
  status?: string;
};

const OwnerRowActions: React.FC<ActionProps> = ({
  onView,
  onEdit,
  onDelete,
  onAccept,
  onReschedule,
  onWithdraw,
  onCancel,
  status,
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const open = Boolean(anchorEl);

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const handleEdit = () => {
    handleClose();
    onEdit();
  };

  const handleView = () => {
    handleClose();
    onView();
  };

  const handleDeleteConfirm = () => {
    setShowDeleteModal(false);
    onDelete();
  };

  return (
    <>
      {/* BACKDROP */}
      {open && (
        <Box
          onClick={handleClose}
          className="fixed inset-0 bg-black/40 z-1000" // dark overlay
        />
      )}

      <Box className="p-0! relative z-1001" onClick={(e) => e.stopPropagation()}>
        <ButtonIcon onClick={handleOpen} aria-haspopup="true" aria-expanded={open}>
          <EllipsesIcon />
        </ButtonIcon>

        <Popover
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          PaperProps={{
            className:
              "max-w-[240px] w-[160px] !p-4 !rounded-lg !shadow-[0_8px_24px_rgba(0,0,0,0.4)]",
            style: { zIndex: 1100 }, // ensure popover is above overlay
          }}
          container={typeof document !== "undefined" ? document.body : undefined}
          disableRestoreFocus
        >
          <Box className="flex flex-col gap-3 w-full">
            {/* Conditional actions based on status */}
            {status && status.toLowerCase().includes("tour booked") ? (
              <>
                <button
                  className="text-left rounded cursor-pointer hover:bg-slate-50 py-1 text-sm font-normal flex items-center gap-3"
                  onClick={() => {
                    handleClose();
                    (onAccept ?? onView)();
                  }}
                >
                  Accept
                </button>

                <button
                  className="text-left rounded cursor-pointer hover:bg-slate-50 py-1 text-sm font-normal flex items-center gap-3"
                  onClick={() => {
                    handleClose();
                    (onReschedule ?? onEdit)();
                  }}
                >
                  Reschedule
                </button>

                <button
                  className="text-left rounded cursor-pointer hover:bg-slate-50 py-1 text-sm font-normal flex items-center gap-3 text-red-600"
                  onClick={() => {
                    handleClose();
                    (onCancel ?? onDelete)();
                  }}
                >
                  Cancel
                </button>
              </>
            ) : status &&
              (status.toLowerCase().includes("accepted") ||
                status.toLowerCase().includes("submitted")) ? (
              <>
                <button
                  className="text-left rounded cursor-pointer hover:bg-slate-50 py-1 text-sm font-normal flex items-center gap-3"
                  onClick={handleView}
                >
                  View
                </button>
              </>
            ) : status && status.toLowerCase().includes("offer sent") ? (
              <>
                <button
                  className="text-left rounded cursor-pointer hover:bg-slate-50 py-1 text-sm font-normal flex items-center gap-3"
                  onClick={handleView}
                >
                  View
                </button>
                <button
                  className="text-left rounded cursor-pointer text-red-600 hover:bg-slate-50 py-1 text-sm font-normal flex items-center gap-3"
                  onClick={handleView}
                >
                  Withdraw
                </button>
              </>
            ) : (
              // default actions
              <>
                <button
                  className="text-left rounded cursor-pointer hover:bg-slate-50 py-1 text-sm font-normal flex items-center gap-3"
                  onClick={handleView}
                >
                  View
                </button>

                <button
                  className="text-left rounded cursor-pointer hover:bg-slate-50 py-1 text-sm font-normal flex items-center gap-3"
                  onClick={handleEdit}
                >
                  Edit
                </button>

                <button
                  className="text-left rounded cursor-pointer hover:bg-slate-50 py-1 text-sm font-normal flex items-center gap-3"
                  onClick={handleEdit}
                >
                  Assign / Reassign
                </button>

                <button
                  className="text-left rounded cursor-pointer hover:bg-slate-50 py-1 text-sm font-normal flex items-center gap-3"
                  onClick={handleView}
                >
                  Deactivate
                </button>

                <button
                  className="text-left rounded cursor-pointer hover:bg-slate-50 py-1 text-sm font-normal flex items-center gap-3 text-red-600"
                  onClick={() => setShowDeleteModal(true)}
                >
                  Delete
                </button>
              </>
            )}
          </Box>
        </Popover>
      </Box>

      {/* Optional delete modal (still commented out)
      <ConfirmModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        icon={<DeleteIcon />}
        title="Are you sure you want to remove owner?"
        description="This action is permanent and cannot be undone."
        confirmLabel="Remove"
        cancelLabel="Cancel"
      /> */}
    </>
  );
};

export default OwnerRowActions;
