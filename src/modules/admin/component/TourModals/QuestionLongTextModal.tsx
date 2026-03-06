"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import { useModalRoute } from "@/utils/hooks/useModalRoute";
import { Button } from "../../../shared/component/Button";
import CloseIcon from "@/modules/shared/assets/svgs/closeIcon.svg";

export default function QuestionLongTextModal() {
  const { control } = useForm();

  const { closeModal } = useModalRoute();
  const [longText, setLongText] = useState<string>("");
  const [identifier, setIdentifier] = useState<string>("");
  const [label, setLabel] = useState<string>("Additional Notes");
  const [placeholder, setPlaceholder] = useState<string>("Enter more details here...");
  const [required, setRequired] = useState<boolean>(true);
  const [disablePrefill, setDisablePrefill] = useState<boolean>(false);
  const [minChars, setMinChars] = useState<number>(0);
  const [maxChars, setMaxChars] = useState<number>(1000);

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
            name="label"
            value={longText}
            onChange={(e) => setLongText(e.target.value)}
            placeholder="Long Text"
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
          <label className="flex items-center gap-2 mt-4 text-xs text-gray-400">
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
            placeholder="Additional Notes"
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
            placeholder="Enter brief description"
            inputClasses="mt-1 !text-sm !h-10"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="minChars" className="text-sm font-medium text-gray-600">
              Minimum Characters
            </label>
            <input
              id="minChars"
              type="number"
              value={minChars}
              onChange={(e) => setMinChars(Number(e.target.value))}
              className="mt-2 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              min={0}
              placeholder="0"
              aria-label="Minimum characters"
            />
          </div>
          <div>
            <label htmlFor="maxChars" className="text-sm font-medium text-gray-600">
              Maximum Characters
            </label>
            <input
              id="maxChars"
              type="number"
              value={maxChars}
              onChange={(e) => setMaxChars(Number(e.target.value))}
              className="mt-2 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              min={0}
              placeholder="1000"
              aria-label="Maximum characters"
            />
          </div>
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
