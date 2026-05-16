import { FormValues, FormErrors, FormTouched, FieldValue } from '../types';

// ─── State ───────────────────────────────────────────────────────────────────

export interface FormState {
  values: FormValues;
  initialValues: FormValues;
  errors: FormErrors;
  touched: FormTouched;
  isSubmitting: boolean;
  autoFocus: boolean;
}

export const createInitialState = (): FormState => ({
  values: {},
  initialValues: {},
  errors: {},
  touched: {},
  isSubmitting: false,
  autoFocus: true,
});

// ─── Actions ─────────────────────────────────────────────────────────────────

export type FormAction =
  | { type: 'REGISTER_FIELD'; name: string; initialValue: FieldValue }
  | { type: 'UNREGISTER_FIELD'; name: string }
  | { type: 'SET_VALUE'; name: string; value: FieldValue }
  | { type: 'SET_TOUCHED'; name: string }
  | { type: 'SET_ERRORS'; name: string; errors: string[] }
  | { type: 'SET_SUBMITTING'; value: boolean }
  | { type: 'RESET_FORM' }
  | { type: 'SET_AUTO_FOCUS'; value: boolean }
  | { type: 'SET_ALL_TOUCHED' };

// ─── Reducer ─────────────────────────────────────────────────────────────────

export function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'REGISTER_FIELD':
      // Don't overwrite existing value on re-render
      if (action.name in state.values) return state;
      return {
        ...state,
        values: { ...state.values, [action.name]: action.initialValue },
        initialValues: { ...state.initialValues, [action.name]: action.initialValue },
        errors: { ...state.errors, [action.name]: [] },
        touched: { ...state.touched, [action.name]: false },
      };

    case 'UNREGISTER_FIELD': {
      const { [action.name]: _v, ...values } = state.values;
      const { [action.name]: _i, ...initialValues } = state.initialValues;
      const { [action.name]: _e, ...errors } = state.errors;
      const { [action.name]: _t, ...touched } = state.touched;
      return { ...state, values, initialValues, errors, touched };
    }

    case 'SET_VALUE':
      return {
        ...state,
        values: { ...state.values, [action.name]: action.value },
      };

    case 'SET_TOUCHED':
      return {
        ...state,
        touched: { ...state.touched, [action.name]: true },
      };

    case 'SET_ERRORS':
      return {
        ...state,
        errors: { ...state.errors, [action.name]: action.errors },
      };

    case 'SET_SUBMITTING':
      return { ...state, isSubmitting: action.value };

    case 'SET_AUTO_FOCUS':
      return { ...state, autoFocus: action.value };

    case 'RESET_FORM':
      return {
        ...state,
        values: { ...state.initialValues },
        errors: Object.keys(state.errors).reduce(
          (acc, k) => ({ ...acc, [k]: [] }),
          {}
        ),
        touched: Object.keys(state.touched).reduce(
          (acc, k) => ({ ...acc, [k]: false }),
          {}
        ),
        isSubmitting: false,
      };

    case 'SET_ALL_TOUCHED':
      return {
        ...state,
        touched: Object.keys(state.touched).reduce(
          (acc, k) => ({ ...acc, [k]: true }),
          {}
        ),
      };

    default:
      return state;
  }
}
