"use client";

import React, { useState } from "react";
import { Toggle } from "@/constants";
import { useModalRoute } from "@/utils/hooks/useModalRoute";
import { ModalRoute } from "@/routes/modalRoutes";
import DeleteIcon from "@/modules/shared/assets/svgs/trashIcon-red.svg";
import EditIcon from "@/modules/shared/assets/svgs/editBlackIcon.svg";

const Questions = () => {
  const { openModal } = useModalRoute();

  const [requiresEmail, setRequiresEmail] = useState<boolean>(false);
  const [requiresPhone, setRequiresPhone] = useState<boolean>(false);
  const [requiresShortText, setRequiresShortText] = useState<boolean>(false);
  const [requiresLongText, setRequiresLongText] = useState<boolean>(false);
  const [requiresAddGuest, setRequiresAddGuest] = useState<boolean>(false);

  const items: Array<{
    id: string;
    title: string;
    subtitle?: string;
    modal?: ModalRoute;
    enabled?: boolean;
    stateChange?: React.Dispatch<React.SetStateAction<boolean>>;
  }> = [
    { id: "name", title: "Your name", subtitle: "Name", modal: ModalRoute.questionName },
    {
      id: "email",
      title: "Email Address",
      subtitle: "Email",
      modal: ModalRoute.questionEmail,
      enabled: requiresEmail,
      stateChange: setRequiresEmail,
    },
    {
      id: "phone",
      title: "Phone Number",
      subtitle: "Phone (preferably whatsApp)",
      modal: ModalRoute.questionPhone,
      enabled: requiresPhone,
      stateChange: setRequiresPhone,
    },
    {
      id: "short",
      title: "What is this booking about?",
      subtitle: "Short Text",
      modal: ModalRoute.questionShortText,
      enabled: requiresShortText,
      stateChange: setRequiresShortText,
    },
    {
      id: "long",
      title: "Additional Notes",
      subtitle: "Long Text",
      modal: ModalRoute.questionLongText,
      enabled: requiresLongText,
      stateChange: setRequiresLongText,
    },
    {
      id: "guests",
      title: "Add Guests",
      subtitle: "Multiple Emails",
      modal: ModalRoute.questionMultipleEmails,
      enabled: requiresAddGuest,
      stateChange: setRequiresAddGuest,
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-base font-semibold mb-4">Booking Questions</h2>
          <p className="text-sm text-gray-500">
            Customize the questions asked on the tour booking page
          </p>
        </div>
        <div>
          <Toggle checked={true} onChange={() => {}} />
        </div>
      </div>

      <div className="mt-6 bg-white border border-[#E6F7F6] rounded-lg p-4">
        <div className="mb-5">
          <h2 className="text-sm font-semibold mb-2">Questions</h2>
          <p className="text-xs text-gray-500">
            Customize the questions asked on the tour booking page
          </p>
        </div>
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 bg-white rounded-md border border-gray-100"
            >
              <div>
                <div className="text-sm font-medium text-gray-800">{item.title}</div>
                {item.subtitle && <div className="mt-1 text-xs text-gray-400">{item.subtitle}</div>}
              </div>

              <div className="flex items-center gap-4">
                {item.id !== "name" && (
                  <>
                    <Toggle
                      checked={!!item.enabled}
                      onChange={(v: boolean) => item.stateChange?.(v)}
                    />
                  </>
                )}
                <button
                  type="button"
                  aria-label={`edit-${item.id}`}
                  onClick={() => item.modal && openModal(item.modal)}
                  className="cursor-pointer"
                >
                  <EditIcon />
                </button>
                <button
                  type="button"
                  aria-label={`delete-${item.id}`}
                  onClick={() => {}}
                  className="cursor-pointer"
                >
                  <DeleteIcon />
                </button>
              </div>
            </div>
          ))}

          <div className="my-3 px-3">
            <button
              type="button"
              onClick={() => openModal(ModalRoute.questionAdd)}
              className="inline-flex cursor-pointer text-text-tertiary items-center gap-2 text-sm "
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm border border-text-tertiary/70">
                +
              </span>
              Add a question
            </button>
          </div>
        </div>
      </div>

      {/** bottom settings */}
      <Settings />
    </div>
  );
};

function Settings() {
  const [requiresConfirmation, setRequiresConfirmation] = useState<boolean>(false);
  const [disableCancelling, setDisableCancelling] = useState<boolean>(false);
  const [disableRescheduling, setDisableRescheduling] = useState<boolean>(true);
  // const [redirectOnBooking, setRedirectOnBooking] = useState<boolean>(true);
  // const [redirectUrl, setRedirectUrl] = useState<string>('');

  return (
    <div className="mt-6">
      <div className="bg-white border border-[#E6F7F6] rounded-lg p-4 space-y-3">
        <div className="flex items-start justify-between py-3 border-[#E6F7F6] border-b">
          <div>
            <div className="text-sm font-medium text-gray-800">Requires confirmation</div>
            <div className="mt-1 text-xs text-gray-400">
              The booking needs to be manually confirmed before it is pushed to your calendar and a
              confirmation is sent.
            </div>
          </div>
          <div>
            <Toggle checked={requiresConfirmation} onChange={setRequiresConfirmation} />
          </div>
        </div>

        <div className="flex items-start justify-between py-3 border-[#E6F7F6] border-b">
          <div>
            <div className="text-sm font-medium text-gray-800">Disable Cancelling</div>
            <div className="mt-1 text-xs text-gray-400">
              Guests can no longer cancel the tour with calendar invite or email
            </div>
          </div>
          <div>
            <Toggle checked={disableCancelling} onChange={setDisableCancelling} />
          </div>
        </div>

        <div className="flex items-start justify-between py-3 border-[#E6F7F6] border-b">
          <div>
            <div className="text-sm font-medium text-gray-800">Disable Rescheduling</div>
            <div className="mt-1 text-xs text-gray-400">
              Guests can no longer reschedule the tour with calendar invite or email
            </div>
          </div>
          <div>
            <Toggle checked={disableRescheduling} onChange={setDisableRescheduling} />
          </div>
        </div>

        {/* <div className="flex items-start justify-between py-3">
          <div className="w-2/3">
            <div className="text-sm font-medium text-gray-800">Redirect on booking</div>
            <div className="mt-1 text-xs text-gray-400">Redirect to a custom URL after a successful booking</div>
            <div className="mt-2 flex items-center gap-3">
              <input
                type="text"
                value={redirectUrl}
                onChange={(e) => setRedirectUrl(e.target.value)}
                placeholder="Enter custom URL"
                className="w-full max-w-md rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <Toggle checked={redirectOnBooking} onChange={setRedirectOnBooking} />
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default Questions;
