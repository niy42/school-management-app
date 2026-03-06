/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  lowerSidebarItems,
  adminSidebarItems,
  staffSidebarItems,
  parentSidebarItems,
  SidebarItemProps,
  routeRoleMessages,
  classDetails,
} from "@/constants";
import SchoolLogo from "@/modules/shared/assets/svgs/school-logo.svg";
import AdminLogo from "@/modules/shared/assets/svgs/admin-logo.svg";
import StaffLogo from "@/modules/shared/assets/svgs/staff.svg";
import ProfileIcon from "@/modules/shared/assets/svgs/Profile.svg";

const SidebarItems: React.FC<SidebarItemProps> = ({
  id,
  label,
  icon,
  arrowIcon,
  isActive,
  onClick,
  isExpanded,
  onToggle,
  subItems,
  pathname,
}) => {
  const router = useRouter();

  return (
    <li
      key={id}
      onClick={arrowIcon && subItems ? onToggle : onClick}
      className={`mb-2 cursor-pointer transition-all duration-200 ${
        isActive && !subItems
          ? "bg-brandColor-active text-white rounded-lg"
          : "hover:bg-gray-50 rounded-lg"
      }`}
    >
      <div className="flex items-center justify-between px-3 py-2">
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center justify-center w-6 h-6 ${
              isActive && !subItems
                ? "text-white [&>*]:filter [&>*]:brightness-0 [&>*]:invert"
                : "text-gray-600"
            }`}
          >
            {icon && <span className="text-lg">{icon}</span>}
          </div>
          <span
            className={`text-sm font-medium ${
              isActive && !subItems ? "text-white" : "text-gray-700"
            }`}
          >
            {label}
          </span>
        </div>
        {arrowIcon && (
          <div
            className={`transition-transform duration-200 ${
              isExpanded && subItems ? "rotate-90" : ""
            } ${isActive && !subItems ? "text-white [&>*]:filter [&>*]:brightness-0 [&>*]:invert" : "text-gray-400"}`}
          >
            {arrowIcon}
          </div>
        )}
      </div>
      <div
        className={`relative transition-all duration-300 ease-in-out ${
          isExpanded && subItems ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <ul className="ml-6 space-y-1 pb-2">
          {(subItems as any)?.length >= 1 &&
            subItems?.map((sub) => (
              <li
                key={sub.id}
                onClick={(e) => {
                  e.stopPropagation();
                  router.push(sub.path);
                }}
                className={`p-2 flex items-center gap-3 rounded-lg text-sm cursor-pointer transition-colors ${
                  pathname === sub.path
                    ? "bg-teal-50 text-teal-600"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {sub?.subIcon && <span className="text-gray-500">{sub.subIcon}</span>}
                <span className="text-sm">{sub.label}</span>
              </li>
            ))}
        </ul>
      </div>
    </li>
  );
};

interface SidebarProps {
  role: "admin" | "staff";
}

export const Sidebar: React.FC<SidebarProps> = ({ role }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<Set<string | number>>(new Set());

  const roleBasedItems =
    role === "admin"
      ? adminSidebarItems
      : role === "staff"
        ? staffSidebarItems
        : parentSidebarItems;

  function flattenItems(items: any[]) {
    return items.flatMap((item) => [item, ...(item.subItems ?? [])]);
  }

  const allSidebarItems = flattenItems([...roleBasedItems, ...lowerSidebarItems]);

  const isActivePath = (itemPath: string) => {
    return (
      pathname === itemPath ||
      (pathname?.startsWith(itemPath) &&
        !allSidebarItems.some(
          (otherItem) =>
            otherItem.path !== itemPath &&
            pathname?.startsWith(otherItem.path) &&
            otherItem.path.length > itemPath.length,
        ))
    );
  };

  const toggleExpanded = (id: string | number) => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const baseMessage =
    role === "admin"
      ? classDetails.adminText
      : role === "staff"
        ? classDetails.staffText
        : classDetails.parentText;

  const dynamicMessage = routeRoleMessages[pathname] || baseMessage;

  return (
    <aside className="w-64 bg-white flex flex-col h-full overflow-hidden border-r border-border-light">
      <div className="p-6">
        <div className="flex flex-col font-bold text-sm text-brandColor-active">
          <div className="flex gap-1">
            <SchoolLogo />{" "}
            {role === "admin" && (
              <div className="">
                <AdminLogo />
              </div>
            )}
            {role === "staff" && (
              <div className="absolute top-15 left-12">
                <StaffLogo />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 overflow-y-auto">
        <ul className="space-y-1">
          {roleBasedItems.map((item, index) => (
            <div key={item.id}>
              <SidebarItems
                {...item}
                isActive={isActivePath(item.path)}
                onClick={() => router.push(item.path)}
                isExpanded={expandedItems.has(item.id)}
                onToggle={() => toggleExpanded(item.id)}
                subItems={item?.subItems}
                pathname={pathname}
              />
              {(index === 3 || index === 6) && (
                <div className="my-4 border-t border-border-light"></div>
              )}
            </div>
          ))}
        </ul>
      </div>

      <div className="p-4 !mb-10 ">
        <div className="flex items-center gap-3 p-3 bg-dashboard-bg rounded-lg">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
            <ProfileIcon />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-gray-900">Adelade Deborah</div>
          </div>
          <div className="text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 9l4-4 4 4m0 6l-4 4-4-4"
              />
            </svg>
          </div>
        </div>
      </div>
    </aside>
  );
};
