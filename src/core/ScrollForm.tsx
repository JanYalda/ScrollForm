import React, { useMemo, FormHTMLAttributes } from 'react';
import {
  StyleAdapter,
  FormValues,
  FormContextValue,
} from '../types';
import { FormContext } from '../context/FormContext';
import { useScrollForm } from '../hooks/useForm';
import { resolveStyle } from '../utils/style';
import { StepperProvider } from '../reducer/StepperProvider';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface ScrollFormProps
  extends Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit' | 'onError'> {
  /** The style adapter to use (Bootstrap, Tailwind, MUI, custom, etc.) */
  adapter: StyleAdapter;
  /**
   * Called when the form is submitted AND all fields pass validation.
   * Receives the current form values.
   */
  onSubmit: (values: FormValues) => void | Promise<void>;
  /** Called on every submit attempt when there are validation errors */
  onError?: (errors: Record<string, string[]>) => void;
  children: React.ReactNode;
}


// ─── Component ───────────────────────────────────────────────────────────────
export const ScrollForm: React.FC<ScrollFormProps> = ({
  adapter,
  onSubmit,
  onError,
  autoFocus = true,
  children,
  ...htmlProps
}) => {
  const {
    state,
    isDirty,
    isValid,
    handleSubmit,
    handleSubmitStep,
    registerField,
    unregisterField,
    setFieldValue,
    setFieldTouched,
    setFieldErrors,
    getFieldState,
  } = useScrollForm({ onSubmit: onSubmit, onError: onError, autoFocus: autoFocus });

  // ── Context Value ─────────────────────────────────────────────────────────
  const contextValue = useMemo<FormContextValue>(
    () => ({
      values: state.values,
      errors: state.errors,
      touched: state.touched,
      isSubmitting: state.isSubmitting,
      autoFocus: state.autoFocus,
      isDirty,
      isValid,
      adapter,
      registerField,
      unregisterField,
      setFieldValue,
      setFieldTouched,
      setFieldErrors,
      getFieldState,
      handleSubmitStep,
    }),
    [
      state,
      isDirty,
      isValid,
      adapter,
      registerField,
      unregisterField,
      setFieldValue,
      setFieldTouched,
      setFieldErrors,
      getFieldState,
      handleSubmitStep,
    ]
  );

  // ── Render ────────────────────────────────────────────────────────────────
  const formStyles = resolveStyle(adapter.form?.());

  return (
    <FormContext.Provider value={contextValue}>
      <form id='form-container' onSubmit={handleSubmit} noValidate {...formStyles} {...htmlProps}>
        <StepperProvider>
          {children}
        </StepperProvider>
      </form>
    </FormContext.Provider>
  );
};

ScrollForm.displayName = 'ScrollForm';
