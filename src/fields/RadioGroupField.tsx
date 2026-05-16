import React from 'react';
import { useFormContext } from '../context/FormContext';
import { FieldShell } from '../core/FieldShell';
import { useField } from '../hooks/useField';
import { ValidationRule, SelectOption } from '../types';
import { resolveStyle } from '../utils/style';

export interface RadioGroupFieldProps {
  name: string;
  options: SelectOption[];
  label?: string;
  hint?: string;
  rules?: ValidationRule[];
  initialValue?: string;
  disabled?: boolean;
  required?: boolean;
  /** Layout direction of the radio options */
  direction?: 'horizontal' | 'vertical';
}

export const RadioGroupField: React.FC<RadioGroupFieldProps> = ({
  name,
  options,
  label,
  hint,
  rules = [],
  initialValue = '',
  disabled = false,
  required,
  direction = 'vertical',
}) => {
  const { adapter } = useFormContext();

  const allRules: ValidationRule[] = [
    ...(required ? [{ type: 'required' as const }] : []),
    ...rules,
  ];

  const { value, fieldState, errors, handleChange, handleBlur, handleFocus, handleSubmitValue } =
    useField({ name, initialValue, rules: allRules, disabled, required: !!required });

  const checkGroupStyles = resolveStyle(adapter.checkGroup?.(fieldState));

  return (
    <FieldShell
      name={name}
      label={label}
      hint={hint}
      errors={errors}
      fieldState={fieldState}
      adapter={adapter}
    >
      <div
        role="radiogroup"
        aria-required={fieldState.required}
        style={{ display: 'flex', flexDirection: direction === 'horizontal' ? 'row' : 'column', gap: '0.5rem' }}
      >
        {options.map((opt) => {
          const optionState = { ...fieldState, value: opt.value };
          const checkInputStyles = resolveStyle(adapter.checkInput?.(optionState));
          const checkLabelStyles = resolveStyle(adapter.checkLabel?.(optionState));
          const optId = `${name}-${opt.value}`;

          return (
            <div key={opt.value} {...checkGroupStyles}>
              <input
                id={optId}
                name={name}
                type="radio"
                value={opt.value}
                checked={value === opt.value}
                disabled={disabled || opt.disabled}
                onChange={(e) => handleChange(e.target.value)}
                onBlur={handleBlur}
                onFocus={handleFocus}
                onKeyDown={(e) => {
                  if (e.ctrlKey && e.key === 'Enter') {
                    e.preventDefault()
                    handleSubmitValue()
                  }
                }}
                aria-invalid={fieldState.invalid}
                {...checkInputStyles}
              />
              <label htmlFor={optId} {...checkLabelStyles}>
                {opt.label}
              </label>
            </div>
          );
        })}
      </div>
    </FieldShell>
  );
};

RadioGroupField.displayName = 'ScrollForm.RadioGroupField';
