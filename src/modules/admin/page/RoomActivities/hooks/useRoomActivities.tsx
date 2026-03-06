"use client";

import React, { useState } from "react";
import NapIcon from "@/modules/shared/assets/svgs/napIcon.svg";
import MealIcon from "@/modules/shared/assets/svgs/mealIcon.svg";
import BottleIcon from "@/modules/shared/assets/svgs/waterIcon.svg";
import PhotoIcon from "@/modules/shared/assets/svgs/photoIcon.svg";
import MedicationIcon from "@/modules/shared/assets/svgs/medicationIcon.svg";
import BathroomIcon from "@/modules/shared/assets/svgs/bathroomIcon.svg";

const useRoomActivities = () => {
  const [isNapLogModalOpen, setIsNapLogModalOpen] = useState(false);
  const [isMealLogModalOpen, setIsMealLogModalOpen] = useState(false);
  const [isWaterLogModalOpen, setIsWaterLogModalOpen] = useState(false);
  const [isPhotoLogModalOpen, setIsPhotoLogModalOpen] = useState(false);
  const [isMedsLogModalOpen, setIsMedsLogModalOpen] = useState(false);
  const [isBathLogModalOpen, setIsBathLogModalOpen] = useState(false);

  const openNapModal = () => setIsNapLogModalOpen(true);
  const closeNapModal = () => setIsNapLogModalOpen(false);

  const openMealModal = () => setIsMealLogModalOpen(true);
  const closeMealModal = () => setIsMealLogModalOpen(false);

  const openWaterModal = () => setIsWaterLogModalOpen(true);
  const closeWaterModal = () => setIsWaterLogModalOpen(false);

  const openPhotoModal = () => setIsPhotoLogModalOpen(true);
  const closePhotoModal = () => setIsPhotoLogModalOpen(false);

  const openMedsModal = () => setIsMedsLogModalOpen(true);
  const closeMedsModal = () => setIsMedsLogModalOpen(false);

  const openBathModal = () => setIsBathLogModalOpen(true);
  const closeBathModal = () => setIsBathLogModalOpen(false);

  const activityActions = [
    {
      name: "Nap",
      icon: <NapIcon className="text-primary-text" />,
      onClick: openNapModal,
    },
    {
      name: "Meal",
      icon: <MealIcon className="text-primary-text" />,
      onClick: openMealModal,
    },
    {
      name: "Water",
      icon: <BottleIcon className="text-primary-text" />,
      onClick: openWaterModal,
    },
    {
      name: "Photo",
      icon: <PhotoIcon className="text-primary-text" />,
      onClick: openPhotoModal,
    },
    {
      name: "Medication",
      icon: <MedicationIcon className="text-primary-text" />,
      onClick: openMedsModal,
    },
    {
      name: "Bathroom",
      icon: <BathroomIcon className="text-primary-text" />,
      onClick: openBathModal,
    },
  ];

  return {
    activityActions,
    isNapLogModalOpen,
    isMealLogModalOpen,
    isWaterLogModalOpen,
    isPhotoLogModalOpen,
    isMedsLogModalOpen,
    isBathLogModalOpen,
    closeNapModal,
    closeMealModal,
    closeWaterModal,
    closePhotoModal,
    closeMedsModal,
    closeBathModal,
  };
};

export default useRoomActivities;
