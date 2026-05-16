import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import {
  createInitialState,
  formReducer,
  FormState,
} from "../reducer/formReducer";
import { FieldState, FieldValue, FormValues, ValidationRule } from "../types";
import { runValidators } from "../utils/validation";

// Internal registry shape — each field registers its validators here
interface FieldMeta {
  rules: ValidationRule[];
  /** When set (via `<Step>`), only this step is validated on "next". */
  stepIndex?: number;
}

interface ScrollFormProps {
  onSubmit?: (values: FormValues) => void | Promise<void>;
  /** Called on every submit attempt when there are validation errors */
  onError?: (errors: Record<string, string[]>) => void;
  autoFocus: boolean;
}

export const useScrollForm = ({
  onSubmit,
  onError,
  autoFocus,
}: ScrollFormProps) => {
  const [state, dispatch] = useReducer(
    formReducer,
    autoFocus,
    (initialAutoFocus): FormState => ({
      ...createInitialState(),
      autoFocus: initialAutoFocus,
    }),
  );

  useEffect(() => {
    dispatch({ type: "SET_AUTO_FOCUS", value: autoFocus });
  }, [autoFocus]);

  // Field metadata (validators) stored in a ref so registration doesn't
  // cause re-renders
  const fieldMetaRef = useRef<Record<string, FieldMeta>>({});

  // ── Registration ─────────────────────────────────────────────────────────

  const registerField = useCallback(
    (
      name: string,
      initialValue: FieldValue,
      rules: ValidationRule[] = [],
      stepIndex?: number,
    ) => {
      fieldMetaRef.current[name] = { rules, stepIndex };
      dispatch({ type: "REGISTER_FIELD", name, initialValue });
    },
    [],
  );

  const unregisterField = useCallback((name: string) => {
    delete fieldMetaRef.current[name];
    dispatch({ type: "UNREGISTER_FIELD", name });
  }, []);

  // ── Field Mutations ───────────────────────────────────────────────────────

  const setFieldValue = useCallback(
    (name: string, value: FieldValue) => {
      dispatch({ type: "SET_VALUE", name, value });
      // Re-validate on change only if field has been touched
      if (state.touched[name]) {
        const meta = fieldMetaRef.current[name];
        if (meta) {
          const errors = runValidators(value, meta.rules, {
            ...state.values,
            [name]: value,
          });
          dispatch({ type: "SET_ERRORS", name, errors });
        }
      }
    },
    [state.touched, state.values],
  );

  const setFieldTouched = useCallback(
    (name: string) => {
      dispatch({ type: "SET_TOUCHED", name });
      // Validate on blur
      const meta = fieldMetaRef.current[name];
      if (meta) {
        const errors = runValidators(
          state.values[name],
          meta.rules,
          state.values,
        );
        dispatch({ type: "SET_ERRORS", name, errors });
      }
    },
    [state.values],
  );

  const setFieldErrors = useCallback((name: string, errors: string[]) => {
    dispatch({ type: "SET_ERRORS", name, errors });
  }, []);

  // ── Derived State ─────────────────────────────────────────────────────────

  const isValid = useMemo(
    () => Object.values(state.errors).every((errs) => errs.length === 0),
    [state.errors],
  );

  const isDirty = useMemo(
    () =>
      Object.keys(state.values).some(
        (k) => state.values[k] !== state.initialValues[k],
      ),
    [state.values, state.initialValues],
  );

  const getFieldState = useCallback(
    (name: string): FieldState => ({
      focused: false, // managed inside field hooks via focusedField ref
      touched: state.touched[name] ?? false,
      dirty: state.values[name] !== state.initialValues[name],
      invalid: (state.errors[name]?.length ?? 0) > 0,
      disabled: false,
      required: false,
      value: state.values[name] ?? "",
    }),
    [state],
  );

  // ── Submit ────────────────────────────────────────────────────────────────

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      dispatch({ type: "SET_SUBMITTING", value: true });
      try {
        await onSubmit?.(state.values);
      } finally {
        dispatch({ type: "SET_SUBMITTING", value: false });
      }
    },
    [state.values, onSubmit, onError],
  );

  const handleSubmitStep = useCallback(
    async (stepIndex: number): Promise<boolean> => {
      const stepFieldNames = Object.entries(fieldMetaRef.current)
        .filter(([, meta]) => meta.stepIndex === stepIndex)
        .map(([name]) => name);

      for (const name of stepFieldNames) {
        dispatch({ type: "SET_TOUCHED", name });
      }

      const allErrors: Record<string, string[]> = {};
      let hasErrors = false;

      for (const name of stepFieldNames) {
        const meta = fieldMetaRef.current[name];
        if (!meta) continue;
        const errors = runValidators(
          state.values[name],
          meta.rules,
          state.values,
        );
        allErrors[name] = errors;
        dispatch({ type: "SET_ERRORS", name, errors });
        if (errors.length > 0) hasErrors = true;
      }

      if (hasErrors) {
        handleErrorFoucs(allErrors);
        onError?.(allErrors);
        return false;
      }
      return true;
    },
    [state.values, onError],
  );

  const handleErrorFoucs = (errors: Record<string, string[]>) => {
    const firstError = Object.entries(errors).find(
      ([, arr]) => Array.isArray(arr) && arr.length > 0,
    );
    if (firstError) {
      const fieldKey = firstError[0];
      const el = document.getElementById(fieldKey);
      if (el) {
        setTimeout(() => {
          el.focus();
        }, 0);
      }
    }
  };

  return {
    state,
    isValid,
    isDirty,
    dispatch,
    handleSubmit,
    handleSubmitStep,
    getFieldState,
    registerField,
    unregisterField,
    setFieldValue,
    setFieldTouched,
    setFieldErrors,
  };
};
