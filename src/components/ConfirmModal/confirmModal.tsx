"use client";

import * as React from "react";
import { Modal, Box } from "@mui/material";
import { Button } from "@/modules/shared/component/Button/WPButton";

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmClassName?: string;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  onClose,
  onConfirm,
  icon,
  title = "Are you sure?",
  description = "This action cannot be undone. Please confirm.",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
}) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0, 0, 0, 0.2)",
      }}
    >
      <Box
        className="bg-white !h-fit w-[480px] rounded-lg shadow-xl text-center px-6 py-8"
        sx={{ outline: "none", height: "35vh", maxHeight: "40vh" }}
      >
        {/* Icon */}
        {icon && (
          <div className="flex justify-center mb-4">
            <div className="w-25 h-20 rounded-full flex items-center justify-center">{icon}</div>
          </div>
        )}

        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-900 mb-2">{title}</h2>

        {/* Description */}
        <p className="text-gray-500 text-sm leading-relaxed mb-5">{description}</p>

        {/* Buttons */}
        <div className="flex gap-3 justify-center w-full">
          <Button
            onClick={onClose}
            isRounded={false}
            className="px-5 w-48 py-2.5 rounded-full !border !border-gray-300 !text-primary-dark-text !font-medium text-sm hover:bg-gray-50 transition cursor-pointer"
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              backgroundColor: "#fff",
              px: 2,
              height: "40px",
              whiteSpace: "nowrap",
              color: "#022F2F",
            }}
          >
            {cancelLabel}
          </Button>
          <Button
            variant="contained"
            isRounded={false}
            onClick={onConfirm}
            className="px-5 !w-48 py-2.5"
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              ":hover": { backgroundColor: "#0B7568" },
              px: 2,
              height: "40px",
              whiteSpace: "nowrap",
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </Box>
    </Modal>
  );
};

export default ConfirmModal;
