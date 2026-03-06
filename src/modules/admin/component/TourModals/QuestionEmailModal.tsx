"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import { Button } from "../../../shared/component/Button";
import { useModalRoute } from "@/utils/hooks/useModalRoute";
import CloseIcon from "@/modules/shared/assets/svgs/closeIcon.svg";

export default function QuestionEmailModal() {
  const { control } = useForm();
  const { closeModal } = useModalRoute();

  const [email, setEmail] = useState<string>("");
  const [identifier, setIdentifier] = useState<string>("");
  const [label, setLabel] = useState<string>("Email Address");
  const [placeholder, setPlaceholder] = useState<string>("Enter Email Address");
  const [required, setRequired] = useState<boolean>(true);
  const [include, setInclude] = useState<string>("");
  const [exclude, setExclude] = useState<string>("");
  const [disablePrefill, setDisablePrefill] = useState<boolean>(false);

  return (
    <div className="max-w-xl mx-auto px-2 bg-white rounded-2xl min-w-[40vw]">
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
          <CWTextField
            control={control}
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            inputClasses="mt-1 !text-sm !h-10"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600">Identifier</label>
          <CWTextField
            control={control}
            name="identifier"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="None"
            inputClasses="mt-1 !text-sm !h-10"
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
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Email Address"
            inputClasses="mt-1 !text-sm !h-10"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600">Placeholder</label>
          <CWTextField
            control={control}
            name="placeholder"
            value={placeholder}
            onChange={(e) => setPlaceholder(e.target.value)}
            placeholder="Enter Email Address"
            inputClasses="mt-1 !text-sm !h-10"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600">Require emails that contain</label>
          <CWTextField
            control={control}
            name="include"
            value={include}
            onChange={(e) => setInclude(e.target.value)}
            placeholder="gmail.com, hotmail.com, ..."
            inputClasses="mt-1 !text-sm !h-10"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600">Exclude emails that contain</label>
          <CWTextField
            control={control}
            name="exclude"
            value={exclude}
            onChange={(e) => setExclude(e.target.value)}
            placeholder="gmail.com, hotmail.com, ..."
            inputClasses="mt-1 !text-sm !h-10"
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
