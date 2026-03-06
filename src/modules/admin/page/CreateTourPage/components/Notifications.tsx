"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Dropdown } from "@/modules/shared/component/Dropdown";
import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import { Toggle, RowItem } from "@/constants";

const resetOptions = ["No reset time", "5 minutes", "10 minutes", "15 minutes"];
const intervalOptions = ["Use tour length (default)", "5 minutes", "10 minutes", "15 minutes"];
const unitOptions = ["Minutes", "Hours", "Days"];

const Notifications = () => {
  const { control } = useForm();
  const [beforeReset, setBeforeReset] = useState<string>(resetOptions[0]);
  const [afterReset, setAfterReset] = useState<string>(resetOptions[0]);
  const [minimumNotice, setMinimumNotice] = useState<string>("2");
  const [minimumUnit, setMinimumUnit] = useState<string>(unitOptions[1]);
  const [interval, setInterval] = useState<string>(intervalOptions[0]);

  const [limitDuration, setLimitDuration] = useState<boolean>(true);
  const [limitUpcoming, setLimitUpcoming] = useState<boolean>(false);
  const [confirmation, setConfirmation] = useState<boolean>(true);

  return (
    <div className="px-6 py-5">
      <div className="bg-white rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Before Tour</label>
            <Dropdown
              options={resetOptions}
              isForm
              value={beforeReset}
              onChangeValue={(v) => setBeforeReset(v as string)}
              textFieldProps={{
                labelOnTop: false,
                placeholder: "No reset time",
                inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                className: "!w-full",
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">After Tour</label>
            <Dropdown
              options={resetOptions}
              isForm
              value={afterReset}
              onChangeValue={(v) => setAfterReset(v as string)}
              textFieldProps={{
                labelOnTop: false,
                placeholder: "No reset time",
                inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                className: "!w-full",
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col items-left justify-center gap-1">
            <div className="">
              <label className="block text-sm font-medium text-gray-700 mb-2 ">
                Minimum Notice (before tour)
              </label>
            </div>
            <div className="flex items-center gap-2 w-full">
              <CWTextField
                control={control}
                name="minimumNotice"
                labelOnTop={false}
                placeholder="2"
                type="number"
                min={0}
                max={59}
                inputClasses="!text-sm !h-10"
                className="w-full"
                onChange={(e) => setMinimumNotice(e.target.value)}
                value={minimumNotice}
              />

              <div className="">
                <Dropdown
                  options={unitOptions}
                  isForm
                  value={minimumUnit}
                  onChangeValue={(v) => setMinimumUnit(v as string)}
                  textFieldProps={{
                    labelOnTop: false,
                    placeholder: unitOptions[1],
                    inputClasses: "!text-sm !h-10 !text-input-gray",
                    className: "w-full",
                  }}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time-slot Intervals
            </label>
            <Dropdown
              options={intervalOptions}
              isForm
              value={interval}
              onChangeValue={(v) => setInterval(v as string)}
              textFieldProps={{
                labelOnTop: false,
                placeholder: intervalOptions[0],
                inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                className: "!w-full",
              }}
            />
          </div>
        </div>

        <div className="border-t border-[#008080]/20 pt-4">
          <RowItem
            title="Limit total tour duration"
            subtitle="Limit the total number of hours available for tours."
            control={<Toggle checked={limitDuration} onChange={setLimitDuration} />}
          />

          <RowItem
            title="Limit number of upcoming tours per family"
            subtitle="Restrict how many pending tour bookings a family can have."
            control={<Toggle checked={limitUpcoming} onChange={setLimitUpcoming} />}
          />

          <RowItem
            title="Confirmation"
            subtitle="The parents should select how to receive confirmations"
            control={<Toggle checked={confirmation} onChange={setConfirmation} />}
          />
        </div>
      </div>
    </div>
  );
};

export default Notifications;
