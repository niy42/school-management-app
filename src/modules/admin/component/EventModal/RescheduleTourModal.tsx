import { useModalRoute } from "@/utils/hooks/useModalRoute";
import React from "react";
import AlertIcon from "@/modules/shared/assets/svgs/alerticon.svg";
const RescheduleTourModal = () => {
  const { closeModal } = useModalRoute();
  return (
    <div className="bg-white rounded-lg max-w-lg mx-auto min-w-[30vw] px-4 relative z-60">
      {/* Header */}
      <div className="flex items-center justify-center mb-4">
        <AlertIcon />
      </div>
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Are you sure you want to deactivate this?
        </h3>
        <p className="text-sm text-gray-600">
          You&apos;ll be signed out of your account and redirected to the login page.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center space-x-2 mb-3">
        <button
          onClick={() => closeModal()}
          className="w-1/3 px-2 py-2 text-sm font-medium cursor-pointer text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={() => {}}
          className="w-1/3 px-2 py-2 text-sm font-medium cursor-pointer text-white bg-[#008080] border border-transparent rounded-md "
        >
          Deactivate
        </button>
      </div>
    </div>
  );
};

export default RescheduleTourModal;
