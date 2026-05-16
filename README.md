# ScrollForm

Accessible, multi-step React forms with a **style adapter** pattern: one form API, swap Bootstrap, Tailwind, unstyled hooks (`data-sf-*`), or your own design system.

[![npm version](https://img.shields.io/npm/v/scrollform)](https://www.npmjs.com/package/scrollform)
[![License](https://img.shields.io/npm/l/scrollform)](./LICENSE)

---

## Development

```bash
npm install scrollform
```

---

## Features

- **Multi-step** — Split form inputs into steps for better UX.
- **Animated steps** — Each steps loads with a subtly fade up.
- **Adapter-driven UI** — Map semantic slots (`wrapper`, `input`, `button`, …) to CSS classes, inline styles, or both.
- **Built-in fields** — Text, textarea, select, checkbox, radio group, submit button.
- **Validation** — Declarative rules (`required`, `minLength`, `email`, `custom`, …) with touch-aware UX.
- **Hooks** — Subscribe to values, errors, metadata, or build fully custom fields with `useField`.

---

## Installation

[![scrollform](https://nodei.co/npm/scrollform.png)](https://npmjs.org/package/scrollform)

---

## Usage

```tsx
import "scrollform/scrollform.css";
import {
  ScrollForm,
  Step,
  TextField,
  SubmitButton,
  bootstrapAdapter,
} from "scrollform";

export function ContactPage() {
  return (
    <ScrollForm
      adapter={bootstrapAdapter}
      onSubmit={(values) => fetch("/api/signup", { method: "POST", body: JSON.stringify(values) })}
      onError={(err) => console.warn(err)}
    >
      <Step>
        <TextField name="name" label="Name" rules={[{ type: "required" }]} />
      </Step>
      <Step>
        <TextField name="email" label="Email" type="email" rules={[{ type: "email" }]} />
      </Step>
      <Step>
        <TextareaField
          name="message"
          rules={[
            {
              type: 'minLength',
              value: 20,
              message: 'Please provide a bit more detail (at least 20 characters).',
            },
          ]}
        />
      </Step>
      <Step>
        <SubmitButton>Finish</SubmitButton>
      </Step>
    </ScrollForm>
  );
}
```

**Styles:** Import `scrollform/scrollform.css` once in your application (e.g. your framework root, layout, or page that renders `<ScrollForm>`). This stylesheet is **required** for correct layout—step transitions, default visibility for fields and navigation, and related styling come from it.

---

## API

### `ScrollForm`

Root `<ScrollForm>` that provides form state and (internally) stepper context for child components.

| Prop         | Type                                            | Description                                                             |
| ------------ | ----------------------------------------------- | ----------------------------------------------------------------------- |
| `adapter`    | `StyleAdapter`                                  | **Required.** Styling system mapping (see below).                       |
| `onSubmit`   | `(values: FormValues) => void \| Promise<void>` | **Required.** Called with values on submit.                             |
| `onError`    | `(errors: Record<string, string[]>) => void`    | Called when a submit attempt fails validation (e.g. multi-step next).   |
| `autoFocus`  | `boolean`                                       | Optional. Defaults to **`true`**. When `true`, focuses the first focusable control when a step becomes active. Use **`false`** to disable. |
| `children`   | `ReactNode`                                     | Fields, steps, buttons.                                                 |
| …            | `FormHTMLAttributes<HTMLFormElement>`           | Standard `<form>` props (except `onSubmit` / `onError` conflict names). |

Behavior notes:

- Validation runs on **blur** (touch) and on **change** after a field has been touched.
- Global **`isValid`** is derived from all field errors being empty.
- With **`autoFocus`** enabled, step changes move focus to the first enabled `input`, `textarea`, `select`, or `button` inside the visible step.

---

## Field components

All fields must live **inside** `<ScrollForm>`. They register with the form on mount and support `rules`, `label`, `hint`, and `required` where applicable.

| Component         | Purpose                                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `TextField`       | `<input>` — `text`, `email`, `password`, `number`, `tel`, `url`, `search`, `date`, `time`, `datetime-local`, `hidden`. |
| `TextareaField`   | `<textarea>`.                                                                                                          |
| `SelectField`     | `<select>` with `options: { label, value, disabled? }[]` and optional `placeholder`.                                   |
| `CheckboxField`   | Single checkbox; requires `checkboxLabel` next to the control.                                                         |
| `RadioGroupField` | Radio group from `options`; `direction?: 'horizontal' \| 'vertical'`.                                                  |
| `SubmitButton`    | `type="submit"` wired to adapter `button` styles and submit state.                                                     |

### `SubmitButton` props

| Prop               | Default | Description                                                         |
| ------------------ | ------- | ------------------------------------------------------------------- |
| `disableOnInvalid` | `false` | When `true`, disables the button if the form has validation errors. |

---

### `Step`

| Prop       | Description                                                                         |
| ---------- | ----------------------------------------------------------------------------------- |
| `children` | Fields for this step.                                                               |
| `position` | Usually **omitted** — assigned automatically by `StepperProvider` from child order. |

---

## Hooks

| Hook                | Returns / behavior                                                                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `useField`          | `{ value, fieldState, errors, handleChange, handleBlur, handleFocus }` — wire custom inputs to the same state and validation as built-in fields. Options: `name`, `initialValue`, `rules`, `disabled`, `required`. |
| `useFormValues`     | Current `FormValues` object.                                                                                                                                                                                       |
| `useFormErrors`     | Current `FormErrors` map.                                                                                                                                                                                          |
| `useFormMeta`       | `{ isSubmitting, isDirty, isValid }`.                                                                                                                                                                              |
| `useFieldValue`     | Value for a single field by `name`.                                                                                                                                                                                |
| `useStepFieldIndex` | `number \| undefined` — step index from `<Step>`; used internally so fields validate with the correct step.                                                                                                        |

Custom field example:

```tsx
import { useField } from "scrollform";

function RatingStars({ name }: { name: string }) {
  const { value, handleChange, handleBlur, fieldState } = useField({
    name,
    initialValue: "0",
    rules: [{ type: "required", message: "Pick a rating" }],
  });

  return (
    <>
      {/* Wire stars to handleChange("1".."5") and handleBlur */}
      <input
        type="hidden"
        name={name}
        value={value as string}
        readOnly
        aria-invalid={fieldState.invalid}
      />
    </>
  );
}
```

---

## Style adapters

Adapters implement `StyleAdapter`: functions per **slot** that receive `FieldState` or `ButtonState` and return a **class string**, **CSSProperties**, or **`{ className?, style? }`**.

### Included adapters

| Export                    | Description                                                                                           |
| ------------------------- | ----------------------------------------------------------------------------------------------------- |
| `unstyledAdapter`         | BEM-style classes (`sf-*`) and `data-sf-*` hooks for your own CSS.                                    |
| `tailwindAdapter`         | Tailwind utility classes (including dark mode). Includes prev/next/continue controls for the stepper. |
| `bootstrapAdapter`        | Bootstrap 5 form patterns (`form-control`, `is-invalid`, …).                                          |
| `bootstrapOutlineAdapter` | Like `bootstrapAdapter`, with an outlined primary submit button.                                      |

### Main slots

| Slot                                              | Role                                                      |
| ------------------------------------------------- | --------------------------------------------------------- |
| `form`                                            | `<form>` element                                          |
| `wrapper`                                         | Outermost field container                                 |
| `label`                                           | `<label>`                                                 |
| `inputWrapper`                                    | Around control + adornments                               |
| `input` / `select` / `textarea`                   | Native controls                                           |
| `checkGroup`, `checkInput`, `checkLabel`          | Checkbox / radio layout                                   |
| `hint`, `error`, `requiredIndicator`              | Helper and error text                                     |
| `button`                                          | `SubmitButton`                                            |
| `previouseButton`, `nextButton`, `nextTextButton` | Stepper controls (responsive split in Tailwind/Bootstrap) |
| `previousIcon`, `nextIcon`                        | SVG HTML strings for icon buttons                         |

Override one slot while keeping the rest:

```tsx
import { tailwindAdapter } from "scrollform";
import type { StyleAdapter } from "scrollform";

const adapter: StyleAdapter = {
  ...tailwindAdapter,
  button: () =>
    "px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700",
};
```

---

## Validation rules

Rules are passed as `rules={[ ... ]}` on fields (and merged with `required` when the `required` prop is set).

| Rule type   | Config                                   | Behavior                                               |
| ----------- | ---------------------------------------- | ------------------------------------------------------ |
| `required`  | `message?`                               | Empty string, `false`, empty array treated as invalid. |
| `minLength` | `value`, `message?`                      | String length.                                         |
| `maxLength` | `value`, `message?`                      | String length.                                         |
| `pattern`   | `value: RegExp`, `message?`              | String must match.                                     |
| `email`     | `message?`                               | Non-empty strings must look like an email.             |
| `custom`    | `fn(value, allValues) => string \| null` | Return an error message string, or `null` if valid.    |

---

## License

ISC — see [package.json](./package.json) `license` field.

---

## Links

- **Repository:** [github.com/JanYalda/ScrollForm](https://github.com/JanYalda/ScrollForm)
- **Issues:** [github.com/JanYalda/ScrollForm/issues](https://github.com/JanYalda/ScrollForm/issues)
