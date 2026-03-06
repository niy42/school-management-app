"use client";

import { Box } from "@mui/system";
import React from "react";

interface InfoField {
  label: string;
  value: string;
}

interface InfoSection2Props {
  title: string;
  fields: InfoField[];
}

interface InfoItem {
  label: string;
  value: string | number | React.ReactNode;
}

interface TagItem {
  label: string;
  colorClass?: string;
}

interface ContactItem {
  label: string;
  value: string | number | React.ReactNode;
}

interface ContactSectionProps {
  title: string;
  items: ContactItem[];
  columns?: 1 | 2 | 3;
}

interface MedicalField {
  label: string;
  value?: string | React.ReactNode;
  tags?: TagItem[];
  bullets?: string[];
}

interface MedicalSectionProps {
  title: string;
  fields: MedicalField[];
  columns?: 1 | 2 | 3;
}

interface InfoSectionProps {
  title: string;
  subtitle?: string;
  items: InfoItem[];
  columns?: number;
}

// Stats Card Component for the top section
export function StatsCard({ items }: { items: InfoItem[] }) {
  return (
    <Box className="bg-white border border-brandColor-active/20 rounded-lg p-6 mb-6">
      <Box className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, idx) => (
          <Box key={idx}>
            <p className="text-sm text-[#667085] mb-1">{item.label}</p>
            <p className="text-base font-medium text-[#101828]">{item.value}</p>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export function InfoSection({ title, subtitle, items, columns = 2 }: InfoSectionProps) {
  return (
    <section className="bg-white rounded-2xl p-6 -mx-1.5">
      {/* Section Title */}
      <h3 className="text-sm font-medium text-teal-600 mb-4 bg-profile-gray rounded-full w-fit p-3">
        {title}
      </h3>

      {/* Optional Subtitle (big heading) */}
      {subtitle && (
        <h4 className="text-lg font-semibold text-brandColor-active mb-2">{subtitle}</h4>
      )}

      {/* Grid of Info Items */}
      <Box className={`grid grid-cols-4 sm:grid-cols-${columns} gap-6`}>
        {items.map((item, idx) => (
          <Box key={idx} className="flex flex-col gap-3">
            <p className="text-sm text-brandColor-active">{item.label}</p>
            <p className="font-semibold text-teal-700">{item.value}</p>
          </Box>
        ))}
      </Box>
    </section>
  );
}

// General Information Section
export const GeneralInfoSection: React.FC<InfoSection2Props> = ({ title, fields }) => {
  return (
    <Box className="bg-white rounded-lg p-6">
      <h3 className="text-base font-semibold text-[#101828] pb-3 border-b border-border-lightGray">
        {title}
      </h3>
      <Box className="space-y-5 py-2 pt-5">
        {fields.map((field, index) => (
          <Box
            key={index}
            className="grid grid-cols-2 items-start gap-10  pb-4 last:border-0 last:pb-0"
          >
            <p className="text-sm text-primary-text-dark min-w-[120px]">{field.label}:</p>
            <p className="text-sm text-left font-semibold text-primary-text-dark flex-1">
              {field.value}
            </p>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export const InfoSection2: React.FC<InfoSection2Props> = ({ title, fields }) => {
  return (
    <section className="bg-white rounded-2xl p-6 -mx-1.5">
      <h3 className="text-sm font-medium text-teal-600 mb-4 bg-profile-gray rounded-full w-fit p-3">
        {title}
      </h3>
      <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 text-sm">
        {fields.map((field, index) => (
          <Box key={index} className="flex flex-col gap-3">
            <p className="text-brandColor-active">{field.label}</p>
            <p className="font-semibold text-teal-700">{field.value}</p>
          </Box>
        ))}
      </Box>
    </section>
  );
};

// Medical Information Section with modern design
export const MedicalInfoSection: React.FC<MedicalSectionProps> = ({ title, fields }) => {
  return (
    <Box className="bg-white border border-brandColor-active/20 rounded-lg p-6">
      <h3 className="text-base font-semibold text-[#101828] pb-3 border-b border-border-lightGray">
        {title}
      </h3>
      <Box className="space-y-5 py-2 pt-5">
        {fields.map((field, idx) => (
          <Box key={idx} className=" pb-4 last:border-0 last:pb-0">
            <Box className="grid grid-cols-2 items-start gap-10">
              <p className="text-sm text-primary-text-dark min-w-[140px]">{field.label}:</p>
              <Box className="text-left flex-1">
                {/* If value is a string, show it */}
                {typeof field.value === "string" && (
                  <p className="text-sm font-semibold text-[#101828]">{field.value}</p>
                )}

                {/* If tags exist, show them inline */}
                {field.tags && field.tags.length > 0 && (
                  <p className="text-sm font-semibold text-[#101828]">
                    {field.tags.map((tag, i) => tag.label).join(", ")}
                  </p>
                )}

                {/* If bullets exist, show them as list */}
                {field.bullets && field.bullets.length > 0 && (
                  <ul className="text-sm font-semibold text-[#101828] space-y-1">
                    {field.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#667085] mt-1">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export const MedicalSection: React.FC<MedicalSectionProps> = ({ title, fields, columns = 2 }) => {
  const colClass =
    columns === 1 ? "sm:grid-cols-1" : columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3";

  return (
    <section className="bg-white rounded-2xl p-6 -mx-1.5">
      <h3 className="text-sm font-medium text-teal-600 mb-4 bg-profile-gray rounded-full w-fit p-3">
        {title}
      </h3>

      <Box className={`grid grid-cols-1 ${colClass} gap-6 text-sm`}>
        {fields.map((field, idx) => (
          <Box
            key={idx}
            className={`flex flex-col gap-3 ${field.label.includes("Other") ? "col-start-2" : ""}`}
          >
            <p className="text-teal-600">{field.label}</p>

            {/* If tags exist, render them */}
            {field.tags ? (
              <Box className="flex flex-wrap gap-2 mt-1">
                {field.tags.map((tag, tIdx) => (
                  <Box
                    key={tIdx}
                    className={`flex gap-2 px-3 py-1 items-center bg-gray-100 text-gray-700 rounded-full text-xs`}
                  >
                    <Box
                      className={`h-2 w-2 rounded-full ${tag.colorClass || "bg-brandColor-active"}`}
                    />
                    <span
                      className={`text-${tag.colorClass?.replace("bg-", "") || "brandColor-active"} mt-0.5 }`}
                    >
                      {tag.label}
                    </span>
                  </Box>
                ))}
              </Box>
            ) : (
              <p className="font-semibold text-teal-700">{field.value}</p>
            )}
          </Box>
        ))}
      </Box>
    </section>
  );
};

// Emergency Contact Section with modern design
export const EmergencyContactSection: React.FC<ContactSectionProps> = ({ title, items }) => {
  return (
    <Box className="bg-white border border-brandColor-active/20 rounded-lg p-6">
      <h3 className="text-base font-semibold text-[#101828] pb-3 border-b border-border-lightGray">
        {title}
      </h3>
      <Box className="space-y-5 py-2 pt-5">
        {items.map((item, idx) => (
          <Box key={idx} className="grid grid-cols-1 lg:grid-cols-4 items-start gap-10 pb-4 last:pb-0">
            <p className="text-sm text-primary-text-dark min-w-[120px]">{item.label}:</p>
            <p className="text-sm font-semibold text-primary-text-dark ">{item.value}</p>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export const ContactSection: React.FC<ContactSectionProps> = ({ title, items, columns = 2 }) => {
  const colClass =
    columns === 1 ? "sm:grid-cols-1" : columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3";

  return (
    <section className="bg-white rounded-2xl p-6 -mx-1.5">
      <h3 className="text-sm font-medium text-teal-600 mb-4 bg-profile-gray rounded-full w-fit p-3">
        {title}
      </h3>

      <Box className={`grid grid-cols-1 ${colClass} gap-6 text-sm`}>
        {items.map((item, idx) => (
          <Box key={idx} className="flex flex-col gap-3">
            <p className="text-teal-600">{item.label}</p>
            <p className="font-semibold text-teal-700">{item.value}</p>
          </Box>
        ))}
      </Box>
    </section>
  );
};
