import { useEffect, useState, useCallback } from "react";
import { useFormContext } from "../context/FormContext";
import { useStepFieldIndex } from "../context/StepIndexContext";
import { FieldValue, FieldState, ValidationRule } from "../types";
import { useNavigation } from "./useNavigation";

export interface UseFieldOptions {
  name: string;
  initialValue?: FieldValue;
  rules?: ValidationRule[];
  disabled?: boolean;
  required?: boolean;
}

export interface UseFieldReturn {
  value: FieldValue;
  fieldState: FieldState;
  errors: string[];
  /** Attach to <input onChange> */
  handleChange: (value: FieldValue) => void;
  /** Attach to <input onBlur> */
  handleBlur: () => void;
  /** Attach to <input onFocus> */
  handleFocus: () => void;
  handleSubmitValue: () => void;
}

/**
 * useField — the hook that wires any input element to the ScrollForm context.
 *
 * Every built-in field component uses this hook internally. You can also
 * use it directly to build your own completely custom field components.
 *
 * @example
 * function MyCustomField({ name }: { name: string }) {
 *   const { value, fieldState, handleChange, handleBlur } = useField({ name });
 *   return (
 *     <input
 *       value={value as string}
 *       onChange={e => handleChange(e.target.value)}
 *       onBlur={handleBlur}
 *     />
 *   );
 * }
 */
export function useField({
  name,
  initialValue = "",
  rules = [],
  disabled = false,
  required = false,
}: UseFieldOptions): UseFieldReturn {
  const {
    values,
    errors,
    registerField,
    setFieldValue,
    setFieldTouched,
    getFieldState,
  } = useFormContext();

  const stepIndex = useStepFieldIndex();
  const [focused, setFocused] = useState(false);
  const { nextEventHandler } = useNavigation();

  // Register on mount; update ref when rules / step change
  useEffect(() => {
    registerField(name, initialValue, rules, stepIndex);
    // return () => unregisterField(name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, registerField, initialValue, rules, stepIndex]);

  const handleChange = useCallback(
    (value: FieldValue) => {
      setFieldValue(name, value);
    },
    [name, setFieldValue],
  );

  const handleBlur = useCallback(() => {
    setFocused(false);
    setFieldTouched(name);
  }, [name, setFieldTouched]);

  const handleFocus = useCallback(() => {
    setFocused(true);
  }, []);

  const handleSubmitValue = useCallback(() => {
    nextEventHandler();
  }, [values]);

  const baseState = getFieldState(name);
  const fieldState: FieldState = {
    ...baseState,
    focused,
    disabled,
    required,
  };

  return {
    value: values[name] ?? initialValue,
    fieldState,
    errors: errors[name] ?? [],
    handleChange,
    handleBlur,
    handleFocus,
    handleSubmitValue,
  };
}
