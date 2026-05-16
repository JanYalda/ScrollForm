import React, { TextareaHTMLAttributes } from 'react';
import { useFormContext } from '../context/FormContext';
import { FieldShell } from '../core/FieldShell';
import { useField } from '../hooks/useField';
import { ValidationRule } from '../types';
import { resolveStyle } from '../utils/style';

export interface TextareaFieldProps
  extends Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    'name' | 'value' | 'onChange' | 'onBlur' | 'onFocus'
  > {
  name: string;
  label?: string;
  hint?: string;
  rules?: ValidationRule[];
  initialValue?: string;
}

export const TextareaField: React.FC<TextareaFieldProps> = ({
  name,
  label,
  hint,
  rules = [],
  initialValue = '',
  disabled = false,
  required,
  rows = 4,
  ...htmlProps
}) => {
  const { adapter } = useFormContext();

  const allRules: ValidationRule[] = [
    ...(required ? [{ type: 'required' as const }] : []),
    ...rules,
  ];

  const { value, fieldState, errors, handleChange, handleBlur, handleFocus, handleSubmitValue } =
    useField({ name, initialValue, rules: allRules, disabled, required: !!required });

  // Fall back to `input` adapter key if `textarea` not defined
  const textareaStyles = resolveStyle(
    (adapter.textarea ?? adapter.input)?.(fieldState)
  );

  return (
    <FieldShell
      name={name}
      label={label}
      hint={hint}
      errors={errors}
      fieldState={fieldState}
      adapter={adapter}
    >
      <textarea
        id={name}
        name={name}
        value={value as string}
        rows={rows}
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
        {...textareaStyles}
        {...htmlProps}
      />
    </FieldShell>
  );
};

TextareaField.displayName = 'ScrollForm.TextareaField';
