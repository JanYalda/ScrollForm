import React, { useEffect, useRef } from "react";
import {
  useStepperContext,
  useStepperDispatchContext,
} from "../context/StepperContext";
import { StepIndexContext } from "../context/StepIndexContext";
import { useFormContext } from "../context/FormContext";

export function Step({
  children,
  position,
}: {
  children: React.ReactNode;
  position?: number;
}) {

  const { autoFocus } = useFormContext();
  const autoFocusRef = useRef(autoFocus);
  autoFocusRef.current = autoFocus;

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
    focusOnFirstInputElement();
  }, [visible, position, dispatch, autoFocus]);

  const focusOnFirstInputElement = () => {
    setTimeout(() => {
      const container =
        document.querySelector(`[data-step-index="${position}"]`) ||
        document.body;
      const firstInput = container.querySelector(
        'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled]), button:not([disabled])'
      );

      if (firstInput && autoFocusRef.current) {
        (firstInput as HTMLElement).focus();
      }
    }, 0);
  };

  if (!visible || position === undefined) return null;

  return (
    <StepIndexContext.Provider value={position}>
      <div data-step-index={position}>
        {children}
      </div>
    </StepIndexContext.Provider>
  );
}

