import { StyleAdapter } from '../types';

/**
 * Unstyled Adapter
 *
 * Passes BEM-like data attributes and a base class name to every slot.
 * This is the recommended starting point when building your own CSS from scratch.
 *
 * Every element gets:
 *  - A `data-sf-*` attribute that reflects the slot name
 *  - A `data-sf-invalid`, `data-sf-touched`, `data-sf-focused` attribute
 *    that your CSS can target with attribute selectors
 *
 * Example CSS:
 *   .sf-input[data-sf-invalid="true"] { border-color: red; }
 *   .sf-input[data-sf-focused="true"] { outline: 2px solid blue; }
 */
export const unstyledAdapter: StyleAdapter = {
  form: () => ({ className: 'sf-form' }),
  wrapper: () => ({
    className: 'sf-field-wrapper',
    style: undefined,
  }),
  label: () => ({ className: 'sf-label' }),
  inputWrapper: () => ({ className: 'sf-input-wrapper' }),
  input: (s) => ({
    className: [
      'sf-input',
      s.invalid && s.touched ? 'sf-input--invalid' : '',
      s.focused ? 'sf-input--focused' : '',
      s.disabled ? 'sf-input--disabled' : '',
    ]
      .filter(Boolean)
      .join(' '),
  }),
  select: (s) => ({
    className: [
      'sf-select',
      s.invalid && s.touched ? 'sf-select--invalid' : '',
      s.disabled ? 'sf-select--disabled' : '',
    ]
      .filter(Boolean)
      .join(' '),
  }),
  textarea: (s) => ({
    className: [
      'sf-textarea',
      s.invalid && s.touched ? 'sf-textarea--invalid' : '',
    ]
      .filter(Boolean)
      .join(' '),
  }),
  checkGroup: () => ({ className: 'sf-check-group' }),
  checkInput: (s) => ({
    className: ['sf-check-input', s.invalid && s.touched ? 'sf-check-input--invalid' : '']
      .filter(Boolean)
      .join(' '),
  }),
  checkLabel: () => ({ className: 'sf-check-label' }),
  hint: () => ({ className: 'sf-hint' }),
  error: () => ({ className: 'sf-error' }),
  requiredIndicator: () => ({ className: 'sf-required' }),
  button: (s) => ({
    className: [
      'sf-button',
      s.submitting ? 'sf-button--submitting' : '',
      s.disabled ? 'sf-button--disabled' : '',
    ]
      .filter(Boolean)
      .join(' '),
  }),
};
