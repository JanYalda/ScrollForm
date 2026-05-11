import { resolveStyle } from "../utils/style";
import {
  useStepperContext,
  useStepperDispatchContext,
} from "../context/StepperContext";
import { useFormContext } from "../context/FormContext";

export const useNavigation = () => {
  const { adapter, isSubmitting, isValid, handleSubmitStep } = useFormContext();
  const state = useStepperContext();
  const dispatch = useStepperDispatchContext();

  const prevBtnStyles = resolveStyle(
    adapter.previouseButton?.({
      submitting: isSubmitting,
      disabled: state.currentStep == 0,
      hasErrors: !isValid,
    }),
  );
  const nextBtnStyles = resolveStyle(
    adapter.nextButton?.({
      submitting: isSubmitting,
      disabled: state.currentStep == state.steps.length - 1,
      hasErrors: !isValid,
    }),
  );
  const nextBtnTextStyles = resolveStyle(
    adapter.nextTextButton?.({
      submitting: isSubmitting,
      disabled: state.currentStep == state.steps.length - 1,
      hasErrors: !isValid,
    }),
  );

  const previousEventHandler = () => {
    dispatch({
      type: "SET_CURRENT_STEP",
      value: state.currentStep - 1,
    });
  };
  const nextEventHandler = async () => {
    console.warn("?");

    const canAdvance = await handleSubmitStep(state.currentStep);
    if (!canAdvance) return;
    dispatch({
      type: "SET_CURRENT_STEP",
      value: state.currentStep + 1,
    });
  };

  return {
    state,
    prevBtnStyles,
    prevIcon: adapter.previousIcon?.({
      submitting: isSubmitting,
      disabled: state.currentStep == 0,
      hasErrors: !isValid,
    }) as string | TrustedHTML,
    nextBtnStyles,
    nextBtnTextStyles,
    nextIcon: adapter.nextIcon?.({
      submitting: isSubmitting,
      disabled: state.currentStep == 0,
      hasErrors: !isValid,
    }) as string | TrustedHTML,
    previousEventHandler,
    nextEventHandler,
  };
};
