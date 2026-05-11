import { useEffect } from "react";
import {
  useStepperContext,
  useStepperDispatchContext,
} from "../context/StepperContext";
import { StepIndexContext } from "../context/StepIndexContext";

export function Step({
  children,
  position,
}: {
  children: React.ReactNode;
  position?: number;
}) {
  const state = useStepperContext();
  const dispatch = useStepperDispatchContext();
  const visible = position === state.currentStep;

  useEffect(() => {
    if (!visible || position === undefined) return;
    dispatch({
      type: "SET_STEP_STARTED",
      value: position,
    });
    // Focus the first input/textarea/select child when this step becomes visible
    focusOnFirstInputElement()

  }, [visible, position, dispatch]);

  const focusOnFirstInputElement = () => {
    setTimeout(() => {
      const container = document.querySelector(`[data-step-index="${position}"]`) || document.body;
      const firstInput = container.querySelector(
        'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled])'
      );
      if (firstInput) {
        (firstInput as HTMLElement).focus();
      }
    }, 0);
  }

  if (!visible || position === undefined) return null;

  return (
    <StepIndexContext.Provider value={position}>
      {children}
    </StepIndexContext.Provider>
  );
}

