import React, { SelectHTMLAttributes } from 'react';
import { useFormContext } from '../context/FormContext';
import { FieldShell } from '../core/FieldShell';
import { useField } from '../hooks/useField';
import { ValidationRule, SelectOption } from '../types';
import { resolveStyle } from '../utils/style';

export interface SelectFieldProps
  extends Omit<
    SelectHTMLAttributes<HTMLSelectElement>,
    'name' | 'value' | 'onChange' | 'onBlur' | 'onFocus'
  > {
  name: string;
  options: SelectOption[];
  label?: string;
  hint?: string;
  placeholder?: string;
  rules?: ValidationRule[];
  initialValue?: string;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  name,
  options,
  label,
  hint,
  placeholder,
  rules = [],
  initialValue = '',
  disabled = false,
  required,
  ...htmlProps
}) => {
  const { adapter } = useFormContext();

  const allRules: ValidationRule[] = [
    ...(required ? [{ type: 'required' as const }] : []),
    ...rules,
  ];

  const { value, fieldState, errors, handleChange, handleBlur, handleFocus, handleSubmitValue } =
    useField({ name, initialValue, rules: allRules, disabled, required: !!required });

  const selectStyles = resolveStyle(adapter.select?.(fieldState));

  return (
    <FieldShell
      name={name}
      label={label}
      hint={hint}
      errors={errors}
      fieldState={fieldState}
      adapter={adapter}
    >
      <select
        id={name}
        name={name}
        value={value as string}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={handleBlur}
        onFocus={handleFocus}
        onKeyDown={(e) => {
          if (e.ctrlKey && e.key === 'Enter') {
            e.preventDefault()
            handleSubmitValue()
          }
        }}
        disabled={disabled}
        aria-required={fieldState.required}
        aria-invalid={fieldState.invalid}
        {...selectStyles}
        {...htmlProps}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
};

SelectField.displayName = 'ScrollForm.SelectField';
