"use client";

import { Dropdown } from "@/modules/shared/component/Dropdown";
import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import { CWTextArea } from "@/modules/shared/component/FormFields/CWTextArea";
import { useForm } from "react-hook-form";
import { useState } from "react";

const BasicInfo = () => {
  const { control } = useForm();
  const [duration, setDuration] = useState<string>("");
  const [location, setLocation] = useState<string>("");

  const durationOptions = ["5 minutes", "10 minutes", "15 minutes", "20 minutes"];
  const locationOptions = ["Stella Maris Academy (Default)"];

  return (
    <div className="px-6 py-5">
      <div className="bg-white rounded-2xl border border-[#E6F7F6] p-6 space-y-6">
        <div className="grid grid-cols-1 gap-4">
          <CWTextField
            control={control}
            name="title"
            label="Tour Title"
            placeholder="Enter tour title"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray"
            className="w-full"
          />

          <CWTextArea
            control={control}
            name="description"
            label="Tour Description"
            placeholder="Enter brief description"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !text-input-gray !h-24"
            className="w-full"
          />

          <CWTextField
            control={control}
            name="url"
            label="URL"
            placeholder="events/your-school | https://your-school..."
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray"
            className="w-full"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Dropdown
                options={durationOptions}
                isForm
                value={duration}
                onChangeValue={(value) => setDuration(value as string)}
                textFieldProps={{
                  label: "Durations",
                  labelClassName: "!text-sm !font-medium !text-input-gray",
                  placeholder: "Select duration",
                  inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                  labelOnTop: true,
                  className: "!w-full",
                }}
                dialogBodyClassName="!p-2 !overflow-hidden"
              />
            </div>

            <div>
              <Dropdown
                options={locationOptions}
                isForm
                value={location}
                onChangeValue={(value) => setLocation(value as string)}
                textFieldProps={{
                  label: "Location",
                  labelClassName: "!text-sm !font-medium !text-input-gray",
                  placeholder: "Select location",
                  inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                  labelOnTop: true,
                  className: "!w-full",
                }}
                dialogBodyClassName="!p-2 !overflow-hidden"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicInfo;
