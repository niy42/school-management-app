"use client";

import * as React from "react";
import { Modal, Box, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import useNotifications from "./hooks/useNotifications";
import NotificationBell from "@/modules/shared/assets/svgs/notification.svg";
import { ButtonIcon } from "../../../shared/component/ButtonIcon";
import BellIcon from "@/modules/shared/assets/svgs/bell-icon.svg";
import CheckRead from "@/modules/shared/assets/svgs/checkRead.svg";

interface NotificationsProps {
  open?: boolean;
  onClose?: () => void;
}

type TabType = "all" | "unread";

const Notifications: React.FC<NotificationsProps> = () => {
  const { notifications, removeNotification } = useNotifications();
  const [activeTab, setActiveTab] = React.useState<TabType>("all");
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const displayedNotifications =
    activeTab === "all" ? notifications : notifications.filter((n) => !n.read);

  return (
    <>
      <Box
        onClick={handleOpen}
        className="!bg-background relative flex items-center gap-1 bg-gray-100 cursor-pointer p-2 !text-sm hover:bg-gray-100 rounded-full transition"
      >
        <BellIcon />
        {notifications.length > 0 && (
          <span className=" bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
            {notifications.length}
          </span>
        )}
      </Box>

      <Modal
        open={open}
        onClose={handleClose}
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          pr: { xs: 2, sm: 4, md: 6 },
          pt: 7,
          // backgroundColor: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "none",
        }}
      >
        <Box className="w-[400px] bg-white rounded-xl text-sm" sx={{ outline: "none" }}>
          <div className="flex items-center justify-start gap-2 px-4 py-2">
            <span className="text-base font-semibold text-gray-900">Notifications</span>
          </div>

          <div className="max-h-96 flex flex-col overflow-y-auto hide-scrollbar">
            {displayedNotifications.length > 0 ? (
              displayedNotifications.map((n) => (
                <div
                  key={n.id}
                  className={`flex justify-between items-start px-4 py-3 rounded-none  ${n.read === false ? "bg-brandColor-active/5" : "!bg-transparent"}`}
                >
                  <div className="flex-1 mr-3">
                    <div className="font-semibold text-gray-900 mb-0.5 text-sm">{n.title}</div>
                    <div className="text-gray-600 leading-relaxed mb-2 text-[13px]">{n.text}</div>
                    <p className="text-[11px] font-normal">{n.time}</p>
                  </div>

                  {n.read === false && (
                    <button
                      onClick={() => removeNotification(n.id)}
                      className="text-gray-600 hover:text-gray-800 w-1.5 h-1.5 rounded-full bg-brandColor-active transition-colors cursor-pointer"
                    ></button>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 py-6">No notifications</div>
            )}
          </div>

          <div className=" border-t border-gray-200 flex py-2 justify-between w-full">
            <button className="w-full text-mediumGray font-medium hover:text-black flex items-center px-4 gap-0.5 rounded-lg hover: cursor-pointer">
              <CheckRead />
              Mark all as read
            </button>
            <button className="w-full text-mediumGray font-medium hover:text-black flex justify-end px-4 rounded-lg hover: cursor-pointer">
              View all
            </button>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default Notifications;
