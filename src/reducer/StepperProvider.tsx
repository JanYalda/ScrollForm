import type { ReactElement } from "react";
import {
    Children,
    cloneElement,
    isValidElement,
    useReducer,
} from "react";
import { createInitialStepperState, StepperContext, StepperContextValue, StepperDispatchAction, StepperDispatchContext } from "../context/StepperContext";
import { Navigation } from "../core/Navigation";


function stepsReducer(state: StepperContextValue, action: StepperDispatchAction) {
    switch (action.type) {
        case "SET_TOTAL_STEPS":
            return {
                ...state,
                steps: action.value
            };
        case "SET_CURRENT_STEP":
            return {
                ...state,
                currentStep: action.value
            };
        case "SET_STEP_STARTED":
            let _steps = state.steps;
            _steps.filter((step) => step.index == action.value).map(step => step.started = true)
            return {
                ...state,
                steps: _steps
            };
        default:
            throw new Error("Unknown action: " + action.type);
    }
}

export function StepperProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(stepsReducer, createInitialStepperState(children));

    return (
        <StepperContext.Provider value={state}>
            <StepperDispatchContext.Provider value={dispatch}>
                {Children.map(children, (child, index) => {
                    if (!isValidElement(child)) return child;
                    return cloneElement(
                        child as ReactElement<{ position?: number }>,
                        { position: index },
                    );
                })}
                <Navigation />
            </StepperDispatchContext.Provider>
        </StepperContext.Provider>
    );
}