import { createContext, useContext } from "react";

/** Set by `<Step>` so fields can register which step they belong to for per-step validation. */
export const StepIndexContext = createContext<number | undefined>(undefined);
StepIndexContext.displayName = "ScrollFormStepIndexContext";

export function useStepFieldIndex(): number | undefined {
  return useContext(StepIndexContext);
}
