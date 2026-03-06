"use client";

import { ChangeEvent, forwardRef, ReactNode, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import {
  BaseTextFieldProps,
  CircularProgress,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  TextField as MUITextField,
  ThemeProvider,
} from "@mui/material";

import EyeHideIcon from "@/modules/shared/assets/svgs/eyeHide.svg";
import EyeShowIcon from "@/modules/shared/assets/svgs/eyeShow.svg";
import SearchIcon from "@/modules/shared/assets/svgs/searchIcon.svg";
import CheckCircleIcon from "@/modules/shared/assets/svgs/successCheckIcon.svg";

import theme from "@/theme/muiTheme";
import classNames from "classnames";

import "./textField.css";

export interface TextFieldProps extends BaseTextFieldProps {
  onChange?: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  errorText?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  isSearch?: boolean;
  readOnly?: boolean;
  labelOnTop?: boolean;
  isLoading?: boolean;
  isRounded?: boolean;
  isSuccess?: boolean;
  isError?: boolean;
  className?: string;
  labelClassName?: string;
  errorTextClassName?: string;
  inputClasses?: string;
  min?: number;
  max?: number;
}

export const TextField = forwardRef<HTMLDivElement, TextFieldProps>(
  (
    {
      type,
      label,
      endIcon,
      startIcon,
      errorText,
      labelOnTop,
      isRounded,
      isLoading,
      isSuccess,
      readOnly,
      isSearch,
      isError,
      className,
      placeholder,
      labelClassName,
      inputClasses,
      errorTextClassName,
      min,
      max,
      variant = "outlined",
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    function endItem() {
      if (type === "password") {
        return (
          <IconButton aria-label="toggle password visibility" onClick={handleClickShowPassword}>
            {showPassword ? (
              <EyeShowIcon className="text-sm" />
            ) : (
              <EyeHideIcon className="text-sm" />
            )}
          </IconButton>
        );
      }

      if (isLoading) {
        return (
          <ThemeProvider theme={theme}>
            <CircularProgress size={20} thickness={6} disableShrink />
          </ThemeProvider>
        );
      }

      if (isSuccess) return <CheckCircleIcon className="successIcon" />;
      if (isError) return <CancelIcon className="dangerIcon" />;

      return endIcon || "";
    }

    return (
      <FormControl
        error={!!errorText}
        fullWidth={props.fullWidth === undefined ? true : props.fullWidth}
      >
        {labelOnTop && (
          <label className={classNames("bd-text-field-label text-xs font-medium", labelClassName)}>
            {label}
          </label>
        )}
        <MUITextField
          ref={ref}
          placeholder={placeholder}
          className={classNames("!text-textColor", { "bd-text-field": !isSearch }, className)}
          label={!labelOnTop ? label : undefined}
          variant={variant}
          type={showPassword ? "text" : type}
          InputLabelProps={{ ...props.InputLabelProps }}
          InputProps={{
            startAdornment: (startIcon || isSearch) && (
              <InputAdornment position="start">
                {startIcon || (isSearch && <SearchIcon />)}
              </InputAdornment>
            ),
            endAdornment: <InputAdornment position="end">{endItem()}</InputAdornment>,
            classes: {
              notchedOutline: classNames({
                "!border-none": isSearch,
                "!border-outline-color !border !border-solid ": variant === "outlined",
              }),
            },
            sx: {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#D0D5DD",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#D0D5DD",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#008080",
                borderWidth: "1px",
              },
            },
            className: classNames(
              "rounded-lg !text-xs",
              {
                "!rounded-full": isRounded,
                "!h-10": !isSearch && !props.multiline,
                "bg-white !rounded-full !h-8": isSearch,
              },
              inputClasses,
            ),
            inputProps: {
              className: isSearch
                ? "!placeholder-dark !placeholder:font-light"
                : "!text-dark !text-xs",
              ...props.inputProps,
              min,
              max,
            },
            readOnly,
          }}
          {...props}
        />
        {errorText && (
          <FormHelperText className={classNames("relative -left-3", errorTextClassName)}>
            {errorText}
          </FormHelperText>
        )}
      </FormControl>
    );
  },
);

TextField.displayName = "TextField";
