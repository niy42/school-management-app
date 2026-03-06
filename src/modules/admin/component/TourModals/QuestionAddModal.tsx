"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Dropdown } from "@/modules/shared/component/Dropdown";
import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import { Button } from "../../../shared/component/Button";
import { useModalRoute } from "@/utils/hooks/useModalRoute";
import CloseIcon from "@/modules/shared/assets/svgs/closeIcon.svg";

const inputTypes = ["Name", "Email", "Phone", "Short Text", "Long Text", "Multiple Emails"];

export default function QuestionAddModal() {
  const [type, setType] = useState<string>("Short Text");
  const { control } = useForm();
  const { closeModal } = useModalRoute();
  const [identifier, setIdentifier] = useState<string>("");
  const [label, setLabel] = useState<string>("");
  const [placeholder, setPlaceholder] = useState<string>("");
  const [required, setRequired] = useState<boolean>(true);
  const [disablePrefill, setDisablePrefill] = useState<boolean>(false);

  return (
    <div className="max-w-2xl mx-auto px-2 bg-white rounded-2xl min-w-[40vw]">
      <div className="flex items-center justify-between border-b border-[#008080]/20">
        <div className="">
          <h1 className="text-lg font-semibold">Add a question</h1>
          <p className="text-sm text-gray-500 mb-4">
            Customize the questions asked on the booking page
          </p>
        </div>
        <button
          type="button"
          aria-label="Close"
          className="cursor-pointer"
          onClick={() => closeModal()}
        >
          <CloseIcon />
        </button>
      </div>

      <div className="space-y-4 mt-4">
        <div>
          <label className="text-sm font-medium text-gray-600">Input Type</label>
          <Dropdown
            options={inputTypes}
            isForm
            value={type}
            onChangeValue={(v) => setType(v as string)}
            textFieldProps={{
              labelOnTop: false,
              placeholder: "Select input type",
              inputClasses: "mt-1 !text-sm !h-10",
              className: "!w-full",
            }}
            dialogBodyClassName="!p-2 !overflow-hidden"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600">Identifier</label>
          <CWTextField
            control={control}
            name="identifier"
            placeholder="None"
            labelOnTop={false}
            inputClasses="mt-1 !text-sm !h-10"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />
          <label className="flex items-center gap-2 mt-2 text-xs text-gray-400">
            <input
              type="checkbox"
              className="accent-[#007C79]"
              checked={disablePrefill}
              onChange={(e) => setDisablePrefill(e.target.checked)}
            />
            <span>Disable input if the URL identifier is prefilled</span>
          </label>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600">Label</label>
          <CWTextField
            control={control}
            name="label"
            placeholder="Label"
            labelOnTop={false}
            inputClasses="mt-1 !text-sm !h-10"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600">Placeholder</label>
          <CWTextField
            control={control}
            name="placeholder"
            placeholder="Placeholder"
            labelOnTop={false}
            inputClasses="mt-1 !text-sm !h-10"
            value={placeholder}
            onChange={(e) => setPlaceholder(e.target.value)}
          />
        </div>

        <div className="flex items-center  mb-5 border-b border-[#008080]/20 py-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="accent-[#007C79]"
              checked={required}
              onChange={(e) => setRequired(e.target.checked)}
            />
            <span className="text-sm">Make this field required</span>
          </label>
        </div>

        <div className="flex justify-end gap-3 mb-4">
          <Button
            onClick={() => closeModal()}
            className="rounded-lg! px-8! border! border-[#E7E7E7]! bg-[#F6F6F6]/50! text-primary-lightGreen!"
          >
            Cancel
          </Button>
          <button className="px-9 py-2 rounded-lg bg-[#007C79] text-white">Save</button>
        </div>
      </div>
    </div>
  );
}
