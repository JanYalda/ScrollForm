import { ButtonState, StyleAdapter } from "../types";

export const tailwindAdapter: StyleAdapter = {
  wrapper: () => "mb-4",
  label: () =>
    "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1",
  inputWrapper: () => "relative",
  input: ({ invalid, focused, disabled }) =>
    [
      "block w-full rounded-md border px-3 py-2 text-sm transition-colors",
      "text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500",
      invalid
        ? "border-red-500 focus:ring-red-500 dark:border-red-400 dark:focus:ring-red-400"
        : "border-gray-300 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:focus:border-blue-400 dark:focus:ring-blue-400",
      focused ? "ring-2 ring-offset-0 dark:ring-offset-gray-900" : "",
      disabled
        ? "bg-gray-100 cursor-not-allowed dark:bg-gray-800"
        : "bg-white dark:bg-gray-800",
    ]
      .filter(Boolean)
      .join(" "),
  select: ({ invalid }) =>
    `block w-full rounded-md border px-3 py-2 text-sm text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 ${
      invalid
        ? "border-red-500 dark:border-red-400"
        : "border-gray-300 dark:border-gray-600"
    }`,
  hint: () => "mt-1 text-xs text-gray-500 dark:text-gray-400",
  error: () => "mt-1 text-xs text-red-600 dark:text-red-400",
  requiredIndicator: () => "text-red-500 dark:text-red-400 ml-0.5",
  button: ({ submitting, disabled }) =>
    `px-4 py-2 rounded-md bg-blue-600 dark:bg-blue-500 text-white font-medium text-sm
     hover:bg-blue-700 dark:hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors
     ${submitting || disabled ? "opacity-25 cursor-not-allowed" : ""}`,
  checkGroup: () => "flex items-center gap-2",
  checkInput: () =>
    "h-4 w-4 rounded border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-500",
  checkLabel: () => "text-sm text-gray-700 dark:text-gray-300",

  previouseButton: ({ submitting, disabled }: ButtonState) =>
    [
      "px-2 py-1.5 rounded-l-md bg-neutral-950 dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-medium text-sm",
      "hover:bg-neutral-700 dark:hover:bg-gray-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors",
      submitting || disabled ? "opacity-25 cursor-not-allowed" : "",
    ]
      .filter(Boolean)
      .join(" "),

  nextButton: ({ submitting, disabled }: ButtonState) =>
    [
      "px-2 py-1.5 rounded-r-md rounded-l-none bg-neutral-950 dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-medium text-sm",
      "hover:bg-neutral-700 dark:hover:bg-gray-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors",
      "md:w-auto w-11/12 hidden md:block",
      submitting || disabled ? "opacity-25 cursor-not-allowed" : "",
    ]
      .filter(Boolean)
      .join(" "),

  nextTextButton: ({ submitting, disabled }: ButtonState) =>
    [
      "px-2 py-1.5 rounded-r-md rounded-l-none bg-neutral-950 dark:bg-gray-700 text-gray-100 dark:text-gray-100 font-medium text-sm",
      "hover:bg-neutral-700 dark:hover:bg-gray-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors",
      "md:w-auto w-11/12 block md:hidden",
      submitting || disabled ? "opacity-25 cursor-not-allowed" : "",
    ]
      .filter(Boolean)
      .join(" "),

  previousIcon: ({}) => {
    return `<svg class="w-4 h-4 text-gray-100 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 8 14">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 1 1.3 6.326a.91.91 0 0 0 0 1.348L7 13" />
                    </svg>`;
  },

  nextIcon: ({}) => {
    return `<svg class="w-4 h-4 text-gray-100 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 8 14">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 13 5.7-5.326a.909.909 0 0 0 0-1.348L1 1" />
                        </svg>`;
  },
};
