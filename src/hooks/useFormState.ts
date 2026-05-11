import { useFormContext } from '../context/FormContext';
import { FormValues, FormErrors } from '../types';

/**
 * useFormValues — subscribe to the current form values from any child component.
 *
 * @example
 * function Preview() {
 *   const values = useFormValues();
 *   return <pre>{JSON.stringify(values, null, 2)}</pre>;
 * }
 */
export function useFormValues(): FormValues {
  return useFormContext().values;
}

/**
 * useFormErrors — subscribe to the current form errors.
 */
export function useFormErrors(): FormErrors {
  return useFormContext().errors;
}

/**
 * useFormMeta — get form-level status flags.
 */
export function useFormMeta() {
  const { isSubmitting, isDirty, isValid } = useFormContext();
  return { isSubmitting, isDirty, isValid };
}

/**
 * useFieldValue — subscribe to a single field's value.
 *
 * @example
 * const email = useFieldValue('email');
 */
export function useFieldValue(name: string) {
  return useFormContext().values[name];
}
