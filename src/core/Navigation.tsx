import React from "react";
import { useNavigation } from "../hooks/useNavigation";

export function Navigation() {
    const { state, nextEventHandler, previousEventHandler, prevBtnStyles, nextBtnStyles, nextBtnTextStyles, prevIcon, nextIcon } = useNavigation()
    return (
        <React.Fragment>
            <div id="form-navigation">
                <button
                    type="button"
                    onMouseDown={previousEventHandler}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            previousEventHandler();
                        }
                    }}
                    disabled={state.currentStep == 0}
                    {...prevBtnStyles}
                    dangerouslySetInnerHTML={{ __html: prevIcon }}
                />
                <button
                    type="button"
                    onMouseDown={nextEventHandler}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            nextEventHandler();
                        }
                    }}
                    disabled={state.currentStep == state.steps.length - 1}
                    {...nextBtnStyles}
                    dangerouslySetInnerHTML={{ __html: nextIcon }}
                />
                <button
                    type="button"
                    onMouseDown={nextEventHandler}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            nextEventHandler();
                        }
                    }}
                    disabled={state.currentStep == state.steps.length - 1}
                    {...nextBtnTextStyles}
                >
                    <span>Continue</span>
                </button>
            </div>
        </React.Fragment >
    )
}