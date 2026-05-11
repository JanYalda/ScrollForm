import { Children, createContext, useContext } from "react";

export interface Step {
  index: number;
  started: boolean;
  complete: boolean;
  meta: string;
}

export interface StepperMeta {
  total: number;
  complete: number;
  remaining: number;
}
export interface StepperContextValue {
  steps: Array<Step>;
  currentStep: number;
  started: false;
  complete: false;
  meta: StepperMeta;
}

export const createInitialStepperState = (
  children: React.ReactNode,
): StepperContextValue => ({
  steps: Children.toArray(children).map(
    (_, index): Step => ({
      index: index,
      started: false,
      complete: false,
      meta: "",
    }),
  ),
  started: false,
  complete: false,
  currentStep: 0,
  meta: {
    complete: 0,
    remaining: 0,
    total: 0,
  },
});

/**
 * VALUES
 */
export const StepperContext = createContext<StepperContextValue | null>(null);
StepperContext.displayName = "ScrollFormStepperContext";

export function useStepperContext(): StepperContextValue {
  const ctx = useContext(StepperContext);
  if (!ctx) {
    throw new Error(
      "[ScrollForm] useStepperContext must be used inside a <ScrollForm> component.",
    );
  }
  return ctx;
}

export type StepperDispatchAction =
  | { type: "SET_TOTAL_STEPS"; name: string; value: Array<Step> }
  | { type: "SET_CURRENT_STEP"; value: number }
  | { type: "SET_STEP_STARTED"; name: string; value: number }
  | { type: "SET_TOUCHED"; name: string }
  | { type: "SET_ERRORS"; name: string; errors: string[] }
  | { type: "SET_SUBMITTING"; value: boolean }
  | { type: "RESET_FORM" }
  | { type: "SET_ALL_TOUCHED" };

/**
 * DISPATCH
 */
export const StepperDispatchContext =
  createContext<React.ActionDispatch<any> | null>(null);
StepperDispatchContext.displayName = "ScrollFormStepperDispatchContext";

export function useStepperDispatchContext(): React.ActionDispatch<any> {
  const ctx = useContext(StepperDispatchContext);
  if (!ctx) {
    throw new Error(
      "[ScrollForm] useStepperDispatchContext must be used inside a <ScrollForm> component.",
    );
  }
  return ctx;
}
