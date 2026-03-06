"use client";

import { ReusableButton } from "@/modules/shared/component/CustomButton/customButtom";
import { ReusableInput } from "@/modules/shared/component/CustomInputField";
import { LockIcon, RowItem, Toggle } from "@/constants";
import React, { useState } from "react";

export const SettingsForm: React.FC = () => {
  const [staffNotifications, setStaffNotifications] = useState(true);
  const [cloudSync, setCloudSync] = useState(false);
  const [maintenanceAlerts, setMaintenanceAlerts] = useState(true);
  const [parentPortalOther, setParentPortalOther] = useState(false);
  const [maintenanceOther, setMaintenanceOther] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);
  const [autoLogout, setAutoLogout] = useState(false);
  const [lastBackup, setLastBackup] = useState(false);
  const [autoBackup, setAutoBackup] = useState(true);

  return (
    <div className="mx-auto p-8 bg-white rounded-2xl shadow-sm">
      {/* Organization */}
      <div className="mb-6">
        <h2 className="text-brandColor-active font-semibold text-lg">Organization</h2>
        <p className="text-xs text-gray-400">Basic organization information</p>
      </div>

      <div className="space-y-5">
        {/* Organization fields */}
        <section>
          <div className="grid grid-cols-2 gap-6">
            <div className="">
              <ReusableInput
                variant="form"
                label="Centre Name"
                labelclassnames="text-sm font-medium font-avenir !text-brandColor-active"
                defaultValue="WHITE PENGUIN Early Learning Center"
                placeholder="Centre Name"
                sx={{ color: "var(--color-brandColor-active)" }}
              />
            </div>
            <ReusableInput
              variant="form"
              label="Timezone"
              labelclassnames="text-sm font-medium font-avenir !text-brandColor-active"
              defaultValue="Eastern Time (EST)"
              placeholder="Timezone"
              sx={{ color: "var(--color-brandColor-active)" }}
            />
            <ReusableInput
              variant="form"
              label="Language"
              labelclassnames="text-sm font-medium font-avenir !text-brandColor-active"
              defaultValue="English"
              sx={{ color: "var(--color-brandColor-active)" }}
            />
            <ReusableInput
              variant="form"
              label="Currency"
              labelclassnames="text-sm font-medium font-avenir !text-brandColor-active"
              defaultValue="USD ($)"
              sx={{ color: "var(--color-brandColor-active)" }}
            />
          </div>
        </section>

        {/* Date & Time */}
        <section>
          <h3 className="text-teal-700 font-semibold text-sm mb-2">Date & Time</h3>
          <p className="text-xs text-gray-400 mb-4">Configure date and time formats</p>
          <div className="grid grid-cols-2 gap-6">
            <ReusableInput
              variant="form"
              label="Date Format"
              labelclassnames="text-sm font-medium font-avenir !text-brandColor-active"
              defaultValue="MM/DD/YYYY"
              sx={{ color: "var(--color-brandColor-active)" }}
            />
            <ReusableInput
              variant="form"
              label="Time Format"
              labelclassnames="text-sm font-medium font-avenir !text-brandColor-active"
              defaultValue="12-hour (AM/PM)"
              sx={{ color: "var(--color-brandColor-active)" }}
            />
          </div>
        </section>

        {/* Email Notifications */}
        <section>
          <h3 className="text-teal-700 font-semibold text-sm mb-2">Email Notifications</h3>
          <p className="text-xs text-gray-400 mb-4">Configure email notification preferences</p>
          <div className="">
            <RowItem
              title="Staff Notifications"
              subtitle="Staff-related updates"
              control={<Toggle checked={staffNotifications} onChange={setStaffNotifications} />}
            />
            <RowItem
              title="Parent Portal"
              subtitle="Parent communication updates"
              control={<Toggle checked={parentPortalOther} onChange={setParentPortalOther} />}
            />
            <RowItem
              title="Maintenance Alerts"
              subtitle="System maintenance notifications"
              control={<Toggle checked={maintenanceAlerts} onChange={setMaintenanceAlerts} />}
            />
          </div>
        </section>

        {/* Other Notifications */}
        <section>
          <h3 className="text-teal-700 font-semibold text-sm mb-2">Other Notifications</h3>
          <p className="text-xs text-gray-400 mb-4">Additional notification channels</p>
          <div className="">
            <RowItem
              title="Parent Portal"
              subtitle="Parent communication updates"
              control={<Toggle checked={parentPortalOther} onChange={setParentPortalOther} />}
            />
            <RowItem
              title="Maintenance Alerts"
              subtitle="System maintenance notifications"
              control={<Toggle checked={maintenanceOther} onChange={setMaintenanceOther} />}
            />
          </div>
        </section>

        {/* Authentication */}
        <section>
          <h3 className="text-teal-700 font-semibold text-sm mb-2">Authentication</h3>
          <p className="text-xs text-gray-400 mb-4">User authentication and access control</p>
          <div className="">
            <ReusableInput
              variant="form"
              label="Password Policy"
              labelclassnames="text-sm mb-2 font-medium font-avenir !text-brandColor-active"
              defaultValue="Medium (8+ Characters, mixed case)"
              sx={{ color: "var(--color-brandColor-active)" }}
            />
            <div className="">
              <RowItem
                title="Two-Factor Authentication"
                subtitle="Require 2FA for all users"
                control={<Toggle checked={twoFactor} onChange={setTwoFactor} />}
              />
              <RowItem
                title="Auto Logout"
                subtitle="Automatically log out inactive users"
                control={<Toggle checked={autoLogout} onChange={setAutoLogout} />}
              />
            </div>
          </div>
        </section>

        {/* Privacy & Compliance */}
        <section>
          <h3 className="text-teal-700 font-semibold text-sm mb-2">Privacy & Compliance</h3>
          <p className="text-xs text-gray-400 mb-4">Data protection and audit settings</p>
          <div className="">
            <div>
              <RowItem
                title="Automatic Backup"
                subtitle="Enable scheduled backups"
                control={<Toggle checked={autoBackup} onChange={setAutoBackup} />}
              />
            </div>
            <ReusableInput
              variant="form"
              label="Data Retention Period"
              labelclassnames="text-sm font-medium font-avenir !text-brandColor-active"
              defaultValue="7 Years"
              sx={{ color: "var(--color-brandColor-active)" }}
            />
            <div>
              <RowItem
                title="Last Backup"
                subtitle="August 15, 2024 at 3:00 AM"
                control={<Toggle checked={lastBackup} onChange={setLastBackup} />}
              />
            </div>
          </div>
        </section>

        {/* Account Actions */}
        <section className="relative">
          <h3 className="text-teal-700 font-semibold text-sm mb-2">Account Actions</h3>
          <p className="text-xs text-gray-400 mb-4">Manage your account.</p>
          <div>
            <ReusableButton
              label="Request Account Deletion"
              variant="outline"
              fullWidth
              size="md"
              leftIcon={<LockIcon className="h-4 w-4 text-gray-400" />}
              className="justify-start !text-brandColor-active !cursor-pointer"
            />
          </div>
          <p className="text-xs w-xl mt-6 relative left-1/2 -translate-x-1/2 text-center text-gray-400">
            Account deletion is permanent and cannot be undone. Please contact your administrator if
            you need to deactivate your account.
          </p>
        </section>

        {/* Cloud Sync */}
        <section>
          <RowItem
            title="Cloud Sync"
            subtitle="Sync data to cloud storage"
            control={<Toggle checked={cloudSync} onChange={setCloudSync} />}
          />
          <ReusableButton
            label="Clear Cache"
            variant="outline"
            fullWidth
            size="md"
            leftIcon={<LockIcon className="h-4 w-4 text-brandColor-active" />}
            className="!text-brandColor-active justify-center !cursor-pointer"
          />
        </section>

        {/* Footer actions */}
        <div className="pt-6 flex justify-center gap-4">
          <ReusableButton
            label="Reset"
            variant="secondary"
            size="md"
            className="!rounded-full !w-32 !cursor-pointer !text-brandColor-active"
          />
          <ReusableButton
            label="Save Changes"
            variant="secondary"
            size="md"
            className="!rounded-full !w-32 !cursor-pointer !text-brandColor-active"
          />
        </div>
      </div>
    </div>
  );
};
