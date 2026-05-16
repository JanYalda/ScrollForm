import { StyleAdapter, FieldState, ButtonState } from "../types";

/**
 * Bootstrap 5 Style Adapter
 *
 * Maps ScrollForm's style slots to Bootstrap 5 utility and component classes.
 *
 * Usage:
 *   import { bootstrapAdapter } from 'ScrollForm/adapters/bootstrap';
 *   <ScrollForm adapter={bootstrapAdapter} ... />
 *
 * Customization:
 *   You can spread and override individual slots:
 *
 *   const myAdapter = {
 *     ...bootstrapAdapter,
 *     button: (state) => `btn btn-success btn-lg ${state.submitting ? 'disabled' : ''}`,
 *   };
 */
export const bootstrapAdapter: StyleAdapter = {
  // ── Form ──────────────────────────────────────────────────────────────────
  form: () => "",

  // ── Field Wrapper ─────────────────────────────────────────────────────────
  wrapper: (_state: FieldState) => "mb-3",

  // ── Label ─────────────────────────────────────────────────────────────────
  label: (_state: FieldState) => "form-label",

  // ── Input Wrapper (container around input + adornments) ───────────────────
  inputWrapper: (_state: FieldState) => "",

  // ── Text / Email / Password / Number / Date inputs ────────────────────────
  input: (state: FieldState) => {
    const base = "form-control";
    const validity = state.touched
      ? state.invalid
        ? "is-invalid"
        : "is-valid"
      : "";
    return [base, validity].filter(Boolean).join(" ");
  },

  // ── Select ────────────────────────────────────────────────────────────────
  select: (state: FieldState) => {
    const base = "form-select";
    const validity = state.touched
      ? state.invalid
        ? "is-invalid"
        : "is-valid"
      : "";
    return [base, validity].filter(Boolean).join(" ");
  },

  // ── Textarea (inherits `input` if not defined, but we set explicitly) ─────
  textarea: (state: FieldState) => {
    const base = "form-control";
    const validity = state.touched
      ? state.invalid
        ? "is-invalid"
        : "is-valid"
      : "";
    return [base, validity].filter(Boolean).join(" ");
  },

  // ── Checkbox / Radio Wrapper ───────────────────────────────────────────────
  checkGroup: (_state: FieldState) => "form-check",

  // ── Checkbox / Radio Input ────────────────────────────────────────────────
  checkInput: (state: FieldState) => {
    const base = "form-check-input";
    const validity = state.touched
      ? state.invalid
        ? "is-invalid"
        : "is-valid"
      : "";
    return [base, validity].filter(Boolean).join(" ");
  },

  // ── Checkbox / Radio Label ────────────────────────────────────────────────
  checkLabel: (_state: FieldState) => "form-check-label",

  // ── Hint / Helper Text ────────────────────────────────────────────────────
  hint: (_state: FieldState) => "form-text text-muted",

  // ── Error Message ─────────────────────────────────────────────────────────
  error: (_state: FieldState) => "invalid-feedback d-block",

  // ── Required Indicator (*) ────────────────────────────────────────────────
  requiredIndicator: (_state: FieldState) => "text-danger",

  // ── Submit Button ─────────────────────────────────────────────────────────
  button: (state: ButtonState) => {
    const base = "btn btn-primary d-block w-100";
    const loading = state.submitting ? "disabled" : "";
    return [base, loading].filter(Boolean).join(" ");
  },

  previouseButton: (state: ButtonState) => {
    const base = "btn btn-dark col-auto d-flex align-items-center justify-content-center px-2 rounded-start rounded-end-0";
    const loading = state.submitting ? "disabled" : "";
    return [base, loading].filter(Boolean).join(" ");
  },

  nextButton: (state: ButtonState) => {
    const base =
      "btn btn-dark col-10 col-md-auto px-2 rounded-end rounded-start-0 d-none d-md-flex align-items-center justify-content-center";
    const loading = state.submitting ? "disabled" : "";
    return [base, loading].filter(Boolean).join(" ");
  },

  nextTextButton: (state: ButtonState) => {
    const base =
      "btn btn-dark col-11 col-md-auto px-2 rounded-end rounded-start-0 d-block d-md-none";
    const loading = state.submitting ? "disabled" : "";
    return [base, loading].filter(Boolean).join(" ");
  },

  previousIcon: () => {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-left" viewBox="0 0 16 16">
                        <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0" />
                    </svg>`;
  },

  nextIcon: () => {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-right" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708" />
                        </svg> `;
  },
};

/**
 * Bootstrap 5 adapter variant with outlined button and no validity classes
 * on pristine (untouched) fields — a common UX pattern.
 */
export const bootstrapOutlineAdapter: StyleAdapter = {
  ...bootstrapAdapter,
  button: (state: ButtonState) =>
    ["btn btn-outline-primary d-block w-100", state.submitting ? "disabled" : ""]
      .filter(Boolean)
      .join(" "),
};
