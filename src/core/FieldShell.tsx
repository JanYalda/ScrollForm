import React from 'react';
import { FieldState, StyleAdapter } from '../types';
import { resolveStyle } from '../utils/style';

interface FieldShellProps {
  name: string;
  label?: string;
  hint?: string;
  errors: string[];
  fieldState: FieldState;
  adapter: StyleAdapter;
  children: React.ReactNode;
}

/**
 * FieldShell renders the structural wrapper around every field:
 *   wrapper > label > inputWrapper (children) > hint > error
 *
 * This keeps the anatomy consistent across all field types while
 * delegating style resolution entirely to the adapter.
 */
export const FieldShell: React.FC<FieldShellProps> = ({
  name,
  label,
  hint,
  errors,
  fieldState,
  adapter,
  children,
}) => {
  const wrapperStyles = resolveStyle(adapter.wrapper?.(fieldState));
  const labelStyles = resolveStyle(adapter.label?.(fieldState));
  const inputWrapperStyles = resolveStyle(adapter.inputWrapper?.(fieldState));
  const hintStyles = resolveStyle(adapter.hint?.(fieldState));
  const errorStyles = resolveStyle(adapter.error?.(fieldState));
  const requiredStyles = resolveStyle(adapter.requiredIndicator?.(fieldState));

  const hintId = hint ? `${name}-hint` : undefined;
  const errorId = errors.length > 0 ? `${name}-error` : undefined;

  return (
    <div {...wrapperStyles}>
      {label && (
        <label htmlFor={name} {...labelStyles}>
          {label}
          {fieldState.required && (
            <span aria-hidden="true" {...requiredStyles}>
              {' '}*
            </span>
          )}
        </label>
      )}

      <div {...inputWrapperStyles}>
        {children}
      </div>

      {hint && !errors.length && (
        <div id={hintId} {...hintStyles}>
          {hint}
        </div>
      )}

      {errors.length > 0 && (
        <div id={errorId} role="alert" {...errorStyles}>
          {errors[0]}
        </div>
      )}
    </div>
  );
};
