import React, { InputHTMLAttributes } from 'react';
import { useFormContext } from '../context/FormContext';
import { FieldShell } from '../core/FieldShell';
import { useField } from '../hooks/useField';
import { ValidationRule } from '../types';
import { resolveStyle } from '../utils/style';

export interface TextFieldProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'name' | 'value' | 'onChange' | 'onBlur' | 'onFocus' | 'type'
  > {
  name: string;
  label?: string;
  hint?: string;
  rules?: ValidationRule[];
  type?:
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'search'
  | 'date'
  | 'time'
  | 'datetime-local'
  | 'hidden';
  initialValue?: string;
}

export const TextField: React.FC<TextFieldProps> = ({
  name,
  label,
  hint,
  rules = [],
  type = 'text',
  initialValue = '',
  disabled = false,
  required,
  ...htmlProps
}) => {
  const { adapter } = useFormContext();

  // Merge 'required' rule with explicit prop
  const allRules: ValidationRule[] = [
    ...(required ? [{ type: 'required' as const }] : []),
    ...rules,
  ];

  const { value, fieldState, errors, handleChange, handleBlur, handleFocus, handleSubmitValue } =
    useField({ name, initialValue, rules: allRules, disabled, required: !!required });

  const inputStyles = resolveStyle(adapter.input?.(fieldState));

  return (
    <FieldShell
      name={name}
      label={label}
      hint={hint}
      errors={errors}
      fieldState={fieldState}
      adapter={adapter}
    >
      <input
        id={name}
        name={name}
        type={type}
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
        aria-describedby={
          [hint && `${name}-hint`, errors.length && `${name}-error`]
            .filter(Boolean)
            .join(' ') || undefined
        }
        {...inputStyles}
        {...htmlProps}
      />
    </FieldShell>
  );
};

TextField.displayName = 'ScrollForm.TextField';
