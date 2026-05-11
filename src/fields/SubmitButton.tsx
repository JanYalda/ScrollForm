import React, { ButtonHTMLAttributes } from 'react';
import { useFormContext } from '../context/FormContext';
import { ButtonState } from '../types';
import { resolveStyle } from '../utils/style';

export interface SubmitButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  children: React.ReactNode;
  /** Disable when form has validation errors (default: false) */
  disableOnInvalid?: boolean;
}

export const SubmitButton: React.FC<SubmitButtonProps> = ({
  children,
  disableOnInvalid = false,
  disabled,
  ...htmlProps
}) => {
  const { adapter, isSubmitting, isValid } = useFormContext();

  const isDisabled =
    disabled || isSubmitting || (disableOnInvalid && !isValid);

  const buttonState: ButtonState = {
    submitting: isSubmitting,
    disabled: isDisabled,
    hasErrors: !isValid,
  };

  const buttonStyles = resolveStyle(adapter.button?.(buttonState));

  return (
    <button
      type="submit"
      disabled={isDisabled}
      aria-busy={isSubmitting}
      {...buttonStyles}
      {...htmlProps}
    >
      {children}
    </button>
  );
};

SubmitButton.displayName = 'ScrollForm.SubmitButton';
