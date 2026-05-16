import { CSSProperties } from "react";

/**
 * The runtime state of a single field, passed into every adapter function.
 * Adapters use this to conditionally apply classes or styles.
 */
export interface FieldState {
  focused: boolean;
  touched: boolean; // user has blurred the field at least once
  dirty: boolean; // value differs from initial value
  invalid: boolean; // has one or more validation errors
  disabled: boolean;
  required: boolean;
  value: string | string[] | boolean;
}

/**
 * The runtime state passed into the submit button adapter.
 */
export interface ButtonState {
  submitting: boolean;
  disabled: boolean;
  hasErrors: boolean;
}

// ─── Style Resolution ────────────────────────────────────────────────────────

/**
 * A style resolver can return either:
 *  - a plain string of CSS class names (Bootstrap, Tailwind, custom CSS)
 *  - a CSSProperties object (inline styles, MUI sx-compatible)
 *  - an object with both `className` and `style` (mixed)
 */
export type StyleResult =
  | string
  | CSSProperties
  | { className?: string; style?: CSSProperties };

// ─── Adapter Interface ───────────────────────────────────────────────────────

/**
 * The StyleAdapter is the single contract between ScrollForm and any styling system.
 * Every key is optional — fall back to unstyled if omitted.
 *
 * Slot anatomy per field:
 *
 *   ┌─ wrapper ────────────────────────────────┐
 *   │  ┌─ label ──────────────────────────┐    │
 *   │  │  Label text           required * │    │
 *   │  └──────────────────────────────────┘    │
 *   │  ┌─ inputWrapper ───────────────────┐    │
 *   │  │  ┌─ input/select/textarea ──┐    │    │
 *   │  │  └─────────────────────────┘    │    │
 *   │  │  ┌─ adornment (opt) ────────┐   │    │
 *   │  │  └─────────────────────────┘   │    │
 *   │  └──────────────────────────────────┘    │
 *   │  ┌─ hint ───────────────────────────┐    │
 *   │  │  Helper text                     │    │
 *   │  └──────────────────────────────────┘    │
 *   │  ┌─ error ──────────────────────────┐    │
 *   │  │  Error message                   │    │
 *   │  └──────────────────────────────────┘    │
 *   └──────────────────────────────────────────┘
 */
export interface StyleAdapter {
  /** Outermost field container */
  wrapper?: (state: FieldState) => StyleResult;
  /** <label> element */
  label?: (state: FieldState) => StyleResult;
  /** Container around the input + any adornments */
  inputWrapper?: (state: FieldState) => StyleResult;
  /** <input>, <textarea> elements */
  input?: (state: FieldState) => StyleResult;
  /** <select> element */
  select?: (state: FieldState) => StyleResult;
  /** <textarea> element (falls back to `input` if omitted) */
  textarea?: (state: FieldState) => StyleResult;
  /** Checkbox / radio wrapper */
  checkGroup?: (state: FieldState) => StyleResult;
  /** Individual checkbox or radio <input> */
  checkInput?: (state: FieldState) => StyleResult;
  /** Individual checkbox or radio <label> */
  checkLabel?: (state: FieldState) => StyleResult;
  /** Inline hint / helper text */
  hint?: (state: FieldState) => StyleResult;
  /** Validation error message */
  error?: (state: FieldState) => StyleResult;
  /** Required field indicator (*) */
  requiredIndicator?: (state: FieldState) => StyleResult;
  /** Submit / action button */
  button?: (state: ButtonState) => StyleResult;
  previouseButton?: (state: ButtonState) => StyleResult;
  nextButton?: (state: ButtonState) => StyleResult;
  nextTextButton?: (state: ButtonState) => StyleResult;
  previousIcon?: (state: ButtonState) => string;
  nextIcon?: (state: ButtonState) => string;
  /** The <form> element itself */
  form?: () => StyleResult;
}

// ─── Validation ──────────────────────────────────────────────────────────────

export type ValidatorFn = (
  value: string | string[] | boolean,
  allValues: FormValues,
) => string | null; // null = valid, string = error message

export type ValidationRule =
  | { type: "required"; message?: string }
  | { type: "minLength"; value: number; message?: string }
  | { type: "maxLength"; value: number; message?: string }
  | { type: "pattern"; value: RegExp; message?: string }
  | { type: "email"; message?: string }
  | { type: "custom"; fn: ValidatorFn };

// ─── Field Config ────────────────────────────────────────────────────────────

export type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "tel"
  | "url"
  | "search"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio"
  | "date"
  | "time"
  | "datetime-local"
  | "hidden";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

// ─── Form Values & Errors ────────────────────────────────────────────────────

export type FieldValue = string | string[] | boolean;
export type FormValues = Record<string, FieldValue>;
export type FormErrors = Record<string, string[]>;
export type FormTouched = Record<string, boolean>;

// ─── Form Context ────────────────────────────────────────────────────────────

export interface FormContextValue {
  values: FormValues;
  errors: FormErrors;
  touched: FormTouched;
  isSubmitting: boolean;
  autoFocus: boolean;
  isDirty: boolean;
  isValid: boolean;
  adapter: StyleAdapter;
  registerField: (
    name: string,
    initialValue: FieldValue,
    rules?: ValidationRule[],
    stepIndex?: number,
  ) => void;
  unregisterField: (name: string) => void;
  setFieldValue: (name: string, value: FieldValue) => void;
  setFieldTouched: (name: string) => void;
  setFieldErrors: (name: string, errors: string[]) => void;
  getFieldState: (name: string) => FieldState;
  handleSubmitStep: (stepIndex: number) => Promise<boolean>;
}
