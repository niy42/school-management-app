import React from 'react';
import { TextareaAutosize } from '@mui/material';
import classNames from 'classnames';

export interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  labelClassName?: string;
  className?: string;
  inputClasses?: string;
  errorMessage?: string;
  labelOnTop?: boolean;
}

export const TextArea: React.FC<TextAreaProps> = ({
  label,
  labelClassName,
  className,
  inputClasses,
  errorMessage,
  labelOnTop = false,
  ...props
}) => {
  return (
    <div className={classNames('flex flex-col w-full', className)}>
      {label && (
        <label
          className={classNames(
            'text-sm font-medium text-gray-700 mb-1',
            labelClassName
          )}
        >
          {label}
        </label>
      )}

      <TextareaAutosize
        minRows={1}
        maxRows={4}
        className={classNames(
          'border border-[#D0D5DD] rounded-md p-2 text-sm outline-none resize-none focus:border-gray-500',
          inputClasses
        )}
        {...props}
      />

      {errorMessage && (
        <p className="text-xs text-red-500 mt-1">{errorMessage}</p>
      )}
    </div>
  );
};
