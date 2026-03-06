import { Control, Controller, FieldError } from 'react-hook-form';

import { Dropdown, DropdownProps, DropdownValue } from '../Dropdown';

import './CWTextField.css';

interface DropdownError {
  name?: FieldError;
  value?: FieldError;
}

interface CWDropdownProps<T extends DropdownValue = DropdownValue>
  extends DropdownProps<T> {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
}

export const CWDropdown = <T extends DropdownValue = DropdownValue>({
  textFieldProps,
  control,
  name,
  ...props
}: CWDropdownProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <Dropdown<T>
          {...props}
          value={value}
          onSelect={onChange}
          textFieldProps={{
            ...textFieldProps,
            errorText:
              error?.message ||
              (error as DropdownError)?.name?.message ||
              (error as DropdownError)?.value?.message,
          }}
        />
      )}
    />
  );
};
