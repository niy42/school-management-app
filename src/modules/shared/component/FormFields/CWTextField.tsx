/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import { Control, Controller } from "react-hook-form";

import classNames from "classnames";
import { TextField as MUITextField } from "@mui/material";
import { TextField, TextFieldProps } from "../TextField";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import "./CWTextField.css";
import { formatAmount, formattedAmountToNumber } from "@/utils/hooks/formatNumber";

export interface CWTextFieldProps extends TextFieldProps {
  name: string;
  isAmount?: boolean;
  control: Control<any>;
  slots?: {
    openPickerIcon?: React.ElementType;
  };
}

export const CWTextField: React.FC<CWTextFieldProps> = ({ isAmount, control, name, ...props }) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value, onBlur, ref, ...field }, fieldState: { error } }) => {
        if (props.type === "data") {
          return (
            <DatePicker
              value={value || null}
              format="DD/MM/YYYY"
              onChange={(newValue) => onChange(newValue)}
              slots={{
                openPickerIcon: props.slots?.openPickerIcon,
                // textField: MUITextField,
              }}
              slotProps={{
                openPickerButton: {
                  className: "!p-4",
                } as any,
                textField: {
                  label: props.label,
                  placeholder: props.placeholder,
                  className: props.className,
                  labelOnTop: props.labelOnTop,
                  labelClassName: props.labelClassName,
                  inputClasses: props.inputClasses,
                  variant: props.variant,
                  fullWidth: props.fullWidth,
                  InputProps: {
                    ...(props as any).InputProps,
                    className: props.inputClasses,
                  },
                  InputLabelProps: props.InputLabelProps,
                  errorText: error?.message,
                } as any,
              }}
            />
          );
        }

        return (
          <TextField
            {...props}
            {...field}
            value={isAmount ? formatAmount(value) || "" : value || ""}
            onChange={(event) => {
              const value = event.target.value;

              if (isAmount) {
                let amountValue = String(value).replace(/[^0-9.-]+/g, "");
                if (amountValue?.split(".")?.[1]?.length > 2) {
                  amountValue = amountValue.slice(0, -1);
                }
                onChange(value.length ? formattedAmountToNumber(amountValue) : "0");
              } else {
                onChange(event.target.value);
              }
              props?.onChange?.(event);
            }}
            onBlur={(event) => {
              onBlur();
              props?.onBlur?.(event);
            }}
            inputRef={ref}
            labelClassName={classNames("text-base !font-[350]", props.labelClassName)}
            errorText={error?.message}
          />
        );
      }}
    />
  );
};
