import React, { InputHTMLAttributes } from 'react';
import { useFormContext } from '../context/FormContext';
import { FieldShell } from '../core/FieldShell';
import { useField } from '../hooks/useField';
import { ValidationRule } from '../types';
import { resolveStyle } from '../utils/style';

export interface CheckboxFieldProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'name' | 'checked' | 'onChange' | 'onBlur' | 'onFocus' | 'type'
  > {
  name: string;
  label?: string;
  checkboxLabel: string; // the label next to the checkbox itself
  hint?: string;
  rules?: ValidationRule[];
  initialValue?: boolean;
}

export const CheckboxField: React.FC<CheckboxFieldProps> = ({
  name,
  label,
  checkboxLabel,
  hint,
  rules = [],
  initialValue = false,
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
    useField({
      name,
      initialValue,
      rules: allRules,
      disabled,
      required: !!required,
    });

  const checkGroupStyles = resolveStyle(adapter.checkGroup?.(fieldState));
  const checkInputStyles = resolveStyle(adapter.checkInput?.(fieldState));
  const checkLabelStyles = resolveStyle(adapter.checkLabel?.(fieldState));

  return (
    <FieldShell
      name={name}
      label={label}
      hint={hint}
      errors={errors}
      fieldState={fieldState}
      adapter={adapter}
    >
      <div {...checkGroupStyles}>
        <input
          id={name}
          name={name}
          type="checkbox"
          checked={value as boolean}
          onChange={(e) => handleChange(e.target.checked)}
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
          {...checkInputStyles}
          {...htmlProps}
        />
        <label htmlFor={name} {...checkLabelStyles}>
          {checkboxLabel}
        </label>
      </div>
    </FieldShell>
  );
};

CheckboxField.displayName = 'ScrollForm.CheckboxField';
