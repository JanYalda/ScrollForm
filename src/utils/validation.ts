import { ValidationRule, FieldValue, FormValues } from '../types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Runs all validation rules against a field value.
 * Returns an array of error messages (empty = valid).
 */
export function runValidators(
  value: FieldValue,
  rules: ValidationRule[] = [],
  allValues: FormValues
): string[] {
  const errors: string[] = [];

  for (const rule of rules) {
    switch (rule.type) {
      case 'required': {
        const isEmpty =
          value === '' ||
          value === false ||
          (Array.isArray(value) && value.length === 0) ||
          value === null ||
          value === undefined;
        if (isEmpty) {
          errors.push(rule.message ?? 'This field is required.');
        }
        break;
      }

      case 'minLength': {
        if (typeof value === 'string' && value.length < rule.value) {
          errors.push(
            rule.message ?? `Must be at least ${rule.value} characters.`
          );
        }
        break;
      }

      case 'maxLength': {
        if (typeof value === 'string' && value.length > rule.value) {
          errors.push(
            rule.message ?? `Must be no more than ${rule.value} characters.`
          );
        }
        break;
      }

      case 'pattern': {
        if (typeof value === 'string' && !rule.value.test(value)) {
          errors.push(rule.message ?? 'Invalid format.');
        }
        break;
      }

      case 'email': {
        if (typeof value === 'string' && value !== '' && !EMAIL_REGEX.test(value)) {
          errors.push(rule.message ?? 'Please enter a valid email address.');
        }
        break;
      }

      case 'custom': {
        const result = rule.fn(value, allValues);
        if (result !== null) errors.push(result);
        break;
      }
    }
  }

  return errors;
}
