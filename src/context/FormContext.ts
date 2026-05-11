import { createContext, useContext } from 'react';
import { FormContextValue } from '../types';

export const FormContext = createContext<FormContextValue | null>(null);
FormContext.displayName = 'ScrollFormContext';

/**
 * Internal hook — consumed by all field components.
 * Throws if used outside <ScrollForm />.
 */
export function useFormContext(): FormContextValue {
  const ctx = useContext(FormContext);
  if (!ctx) {
    throw new Error(
      '[ScrollForm] useFormContext must be used inside a <ScrollForm> component.'
    );
  }
  return ctx;
}
