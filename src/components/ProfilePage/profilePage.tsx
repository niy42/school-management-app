"use client";

import React from "react";
import {
  StatsCard,
  GeneralInfoSection,
  MedicalInfoSection,
  EmergencyContactSection,
} from "./ProfileSections";
import { useChildren } from "@/modules/admin/page/Children/hook/useChildren";

export default function ProfilePage({ childId }: { childId: string }) {
  const { generalInfo, medicalInfo, statsInfo, emergencyContact } = useChildren(childId);

  return (
    <div className="space-y-6 w-full">
      {/* === Stats Cards === */}
      <StatsCard items={statsInfo} />

      {/* === Two Column Layout: General Info & Medical Info === */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Information */}
        <GeneralInfoSection title="General Information" fields={generalInfo} />

        {/* Medical Information */}
        <MedicalInfoSection title="Medical Information" fields={medicalInfo} />
      </div>

      {/* === Emergency Contact === */}
      <EmergencyContactSection title="Emergency Contact" items={emergencyContact} />
    </div>
  );
}
