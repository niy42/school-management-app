"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Dropdown } from "@/modules/shared/component/Dropdown";
import { CWTextField } from "@/modules/shared/component/FormFields/CWTextField";
import DeleteIcon from "@/modules/shared/assets/svgs/red-thrash.svg";

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

type TimeSlot = {
  id: string;
  hour: string;
  minute: string;
};

const defaultSlot = (): TimeSlot => ({
  id: Math.random().toString(36).substr(2, 9),
  hour: "09",
  minute: "30",
});

const Availability = () => {
  const { control } = useForm();
  const [preset, setPreset] = useState<string>("Week Days (Default)");
  const [days, setDays] = useState(() =>
    weekdays.map((day) => ({
      id: Math.random().toString(36).substr(2, 9),
      day,
      slots: [defaultSlot()],
    })),
  );

  const presetOptions = ["Week Days (Default)", "Everyday", "Custom"];

  const addSlot = (dayIndex: number) => {
    setDays((prev) => {
      return prev.map((day, index) => {
        if (index === dayIndex) {
          return {
            ...day,
            slots: [...day.slots, defaultSlot()],
          };
        }
        return day;
      });
    });
  };

  const removeSlot = (dayIndex: number, slotId: string) => {
    setDays((prev) => {
      return prev.map((day, index) => {
        if (index === dayIndex) {
          const newSlots = day.slots.filter((slot) => slot.id !== slotId);
          return {
            ...day,
            slots: newSlots.length > 0 ? newSlots : [defaultSlot()],
          };
        }
        return day;
      });
    });
  };

  const updateSlot = (dayIndex: number, slotId: string, field: keyof TimeSlot, value: string) => {
    setDays((prev) => {
      return prev.map((day, index) => {
        if (index === dayIndex) {
          const newSlots = day.slots.map((slot) => {
            if (slot.id === slotId) {
              return { ...slot, [field]: value };
            }
            return slot;
          });
          return { ...day, slots: newSlots };
        }
        return day;
      });
    });
  };

  return (
    <div className="px-6 py-5">
      <div className="bg-white rounded-2xl border border-[#E6F7F6] p-6 space-y-4">
        <div>
          <Dropdown
            options={presetOptions}
            isForm
            value={preset}
            onChangeValue={(v) => setPreset(v as string)}
            textFieldProps={{
              label: "Availability",
              labelOnTop: true,
              labelClassName: "!text-sm !font-medium !text-input-gray",
              placeholder: "Week Days (Default)",
              inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
              className: "!w-full",
            }}
            dialogBodyClassName="!p-2 !overflow-hidden"
          />
        </div>

        <div className="space-y-3">
          {days.map((d, dayIdx) => (
            <div key={d.id} className="flex items-start gap-4">
              <div className="w-48">
                <Dropdown
                  options={weekdays}
                  isForm
                  value={d.day}
                  onChangeValue={(v) =>
                    setDays((prev) =>
                      prev.map((p, i) => (i === dayIdx ? { ...p, day: v as string } : p)),
                    )
                  }
                  textFieldProps={{
                    label: "",
                    labelOnTop: false,
                    placeholder: d.day,
                    inputClasses: "mt-1 !text-sm !h-10 !text-input-gray",
                    className: "!w-full",
                  }}
                  dialogBodyClassName="!p-2 !overflow-hidden"
                />
              </div>

              <div className="flex">
                <div className="space-y-2">
                  {d.slots.map((slot) => (
                    <div key={slot.id} className="flex items-center gap-10">
                      <CWTextField
                        control={control}
                        name={`hour-${slot.id}`}
                        label=""
                        placeholder="09"
                        min={0}
                        max={12}
                        type="number"
                        labelOnTop={false}
                        inputClasses="!text-sm !h-10 !text-center w-20!"
                        className="w-16!"
                        onChange={(e) => updateSlot(dayIdx, slot.id, "hour", e.target.value)}
                        value={slot.hour}
                      />

                      <span className="text-gray-400">:</span>

                      <CWTextField
                        control={control}
                        name={`minute-${slot.id}`}
                        label=""
                        placeholder="30"
                        type="number"
                        min={0}
                        max={59}
                        labelOnTop={false}
                        inputClasses="!text-sm !h-10 !text-center w-20"
                        className="w-16"
                        onChange={(e) => updateSlot(dayIdx, slot.id, "minute", e.target.value)}
                        value={slot.minute}
                      />

                      <button
                        type="button"
                        onClick={() => addSlot(dayIdx)}
                        className="ml-4 text-2xl text-gray-400 hover:text-green-600"
                        aria-label="add-slot"
                      >
                        +
                      </button>

                      {d.slots.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSlot(dayIdx, slot.id)}
                          className="ml-2 text-lg cursor-pointer"
                          aria-label="remove-slot"
                        >
                          <DeleteIcon />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Availability;
