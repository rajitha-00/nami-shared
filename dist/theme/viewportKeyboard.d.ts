export interface ViewportKeyboardState {
    viewportHeight: number;
    offsetTop: number;
    keyboardOpen: boolean;
    compactHeight: boolean;
}
export interface ViewportKeyboardOptions {
    /** Height below which landscape/compact dialog rules engage even without keyboard. */
    compactThresholdPx?: number;
    /** Delay before scrolling the focused control into view while OS keyboard animates. */
    scrollDelayMs?: number;
}
/** Returns true when the element accepts text/keyboard input (triggers soft keyboard). */
export declare const isEditableElement: (el: Element | null) => el is HTMLElement;
export interface ComputeStateInput {
    innerHeight: number;
    innerWidth: number;
    visualHeight?: number;
    visualOffsetTop?: number;
    baselineHeight?: number;
    editableFocused: boolean;
    compactThresholdPx?: number;
}
/**
 * Pure calculation for virtual keyboard & short-viewport state.
 * Handles both `resizes-visual` (visualViewport shrinks while innerHeight stays large)
 * and `resizes-content` (both innerHeight and visualViewport shrink together).
 */
export declare const computeViewportKeyboardState: ({ innerHeight, innerWidth, visualHeight, visualOffsetTop, baselineHeight, editableFocused, compactThresholdPx, }: ComputeStateInput) => ViewportKeyboardState;
/**
 * Attaches global `visualViewport` and `focusin` listeners on `window`/`document`
 * so dialogs, drawers, and inputs stay visible when a tablet virtual keyboard opens
 * (including when a Bluetooth keyboard is paired and the OS still shows the soft keyboard).
 *
 * Safe to invoke multiple times; returns an idempotent cleanup function.
 */
export declare const initViewportKeyboardAdapter: (options?: ViewportKeyboardOptions) => (() => void);
