import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { CWTextArea } from "@/modules/shared/component/FormFields/CWTextArea";
import { Button } from "@/modules/shared/component/Button";
import { Dropdown } from "@/modules/shared/component/Dropdown";
import { DUMMY_FORM_DATA } from "../helpers";
import GuestIcon from "@/modules/shared/assets/svgs/guest.svg";

const inputTypes = ["School Website", "Blog Post/ Article", "Google Search", "WhatsApp"];

const BookingForm: React.FC<{
  onBack: () => void;
  onBookingConfirmed: (formData: object) => void;
}> = ({ onBack, onBookingConfirmed }) => {
  const { control } = useForm();
  const [source, setSource] = useState<string>("");
  const[isGuests, setIsGuests] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onBookingConfirmed(DUMMY_FORM_DATA);
  };

  return (
    <div className="pt-8 pb-4 pl-8 pr-4 border-l border-[#7D7D7DCC]/80  w-full lg:w-2/3">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
        <CWTextField
          control={control}
          name="name"
          label="Name*"
          placeholder="Enter name"
          labelOnTop
          labelClassName="!text-sm !font-medium !text-input-gray"
          inputClasses="mt-1 !text-sm !h-10 !text-input-gray"
          className="w-full"
        />

        <CWTextField
          control={control}
          name="email"
          label="Email Address*"
          placeholder="Enter email address"
          labelOnTop
          labelClassName="!text-sm !font-medium !text-input-gray"
          inputClasses="mt-1 !text-sm !h-10 !text-input-gray"
          className="w-full"
        />
        <CWTextArea
          control={control}
          name="description"
          label="Additional Notes"
          placeholder="Enter brief description..."
          labelOnTop
          labelClassName="!text-sm !font-medium !text-input-gray"
          inputClasses="mt-1 !text-sm !text-input-gray !h-24"
          className="w-full"
        />

        {/* How did you hear about us? */}
        <div className="space-y-1">
          <div>
            <label className="text-sm font-medium text-gray-600">How did you hear about us?*</label>
            <Dropdown
              options={inputTypes}
              isForm
              value={source}
              onChangeValue={(v) => setSource(v as string)}
              textFieldProps={{
                labelOnTop: false,
                placeholder: "Select source",
                inputClasses: "mt-1 !text-sm !h-10",
                className: "!w-full",
              }}
              dialogBodyClassName="!p-2 !overflow-hidden"
            />
          </div>
        </div>

        {/* Add Guests */}
        <div className="pt-2">
          {isGuests && (
            <CWTextField
            control={control}
            name="guests"
            label="Add guests"
            placeholder="Enter email address"
            labelOnTop
            labelClassName="!text-sm !font-medium !text-input-gray"
            inputClasses="mt-1 !text-sm !h-10 !text-input-gray"
            className="w-full mb-3!"
          />
          )}

          <button onClick={()=>setIsGuests(true)} type="button" className="flex gap-1 items-center">
            <GuestIcon/>
            <p className="text-sm">Add {isGuests && "another"} guest</p>
          </button>
        </div>

        <div className="flex items-center text-sm border-b border-border-light py-4">
          <div>
            By proceeding, you agree to our <span className="font-semibold">Terms</span> and{" "}
            <span className=" font-semibold">Privacy Policy</span>.
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-4">
          <Button
            onClick={onBack}
            className="rounded-lg! px-8! border! border-border-gray! bg-background-offwhite/50! text-primary-lightGreen!"
          >
            Back
          </Button>
          <button type="submit" className="px-9 py-2 rounded-lg bg-[#007C79] text-white">
            Confirm
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
