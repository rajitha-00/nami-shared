const NON_TEXT_INPUT_TYPES = new Set([
  'button',
  'checkbox',
  'color',
  'file',
  'hidden',
  'image',
  'radio',
  'range',
  'reset',
  'submit',
]);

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
export const isEditableElement = (el: Element | null): el is HTMLElement => {
  if (!el || typeof HTMLElement === 'undefined') return false;
  if (!(el instanceof HTMLElement)) {
    const tag = el.tagName?.toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  }
  const tag = el.tagName.toUpperCase();
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (tag === 'INPUT') {
    const inputType = ((el as HTMLInputElement).type || 'text').toLowerCase();
    return !NON_TEXT_INPUT_TYPES.has(inputType);
  }
  if (el.isContentEditable || el.getAttribute('contenteditable') === 'true') return true;
  const role = el.getAttribute('role');
  return role === 'textbox' || role === 'combobox' || role === 'spinbutton';
};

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
export const computeViewportKeyboardState = ({
  innerHeight,
  innerWidth,
  visualHeight,
  visualOffsetTop = 0,
  baselineHeight,
  editableFocused,
  compactThresholdPx = 540,
}: ComputeStateInput): ViewportKeyboardState => {
  const safeInner = Math.max(0, innerHeight);
  const safeVisual =
    typeof visualHeight === 'number' && Number.isFinite(visualHeight) && visualHeight > 0
      ? visualHeight
      : safeInner;
  const viewportHeight = Math.round(Math.min(safeInner || safeVisual, safeVisual));
  const offsetTop = Math.max(0, Math.round(visualOffsetTop));

  const shrunkFromInner =
    safeInner > 0 && safeVisual < safeInner * 0.78 && safeInner - safeVisual > 120;

  const effectiveBaseline =
    typeof baselineHeight === 'number' && baselineHeight > 0 ? baselineHeight : safeInner;
  const shrunkFromBaseline =
    editableFocused && effectiveBaseline - viewportHeight > 120 && viewportHeight <= compactThresholdPx;

  const compactLandscapeFocus =
    editableFocused && innerWidth > innerHeight && viewportHeight > 0 && viewportHeight <= 480;

  const keyboardOpen = shrunkFromInner || shrunkFromBaseline || compactLandscapeFocus;
  const compactHeight = keyboardOpen || (viewportHeight > 0 && viewportHeight <= compactThresholdPx);

  return {
    viewportHeight,
    offsetTop,
    keyboardOpen,
    compactHeight,
  };
};

const scrollFocusedElementIntoView = (target: HTMLElement | null) => {
  if (!target || !target.isConnected) return;
  if (typeof target.scrollIntoView !== 'function') return;
  try {
    target.scrollIntoView({
      block: 'center',
      inline: 'nearest',
      behavior: 'smooth',
    });
  } catch {
    target.scrollIntoView();
  }
};

/**
 * Attaches global `visualViewport` and `focusin` listeners on `window`/`document`
 * so dialogs, drawers, and inputs stay visible when a tablet virtual keyboard opens
 * (including when a Bluetooth keyboard is paired and the OS still shows the soft keyboard).
 *
 * Safe to invoke multiple times; returns an idempotent cleanup function.
 */
export const initViewportKeyboardAdapter = (
  options: ViewportKeyboardOptions = {},
): (() => void) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => undefined;
  }

  const compactThresholdPx = options.compactThresholdPx ?? 540;
  const scrollDelayMs = options.scrollDelayMs ?? 150;
  const baselines: Record<'landscape' | 'portrait', number> = {
    landscape: 0,
    portrait: 0,
  };
  let scrollTimer: ReturnType<typeof setTimeout> | null = null;
  let focusOutTimer: ReturnType<typeof setTimeout> | null = null;
  let wasKeyboardOpen = false;

  const sync = (triggerScrollIfNewlyOpen = false) => {
    const vv = window.visualViewport;
    const innerWidth = window.innerWidth;
    const innerHeight = window.innerHeight;
    const orientation = innerWidth >= innerHeight ? 'landscape' : 'portrait';
    const active = document.activeElement;
    const editableFocused = isEditableElement(active);

    if (!editableFocused) {
      const candidate = Math.max(innerHeight, vv?.height ?? 0);
      if (candidate > 0) {
        baselines[orientation] = Math.max(baselines[orientation], candidate);
      }
    }

    const state = computeViewportKeyboardState({
      innerHeight,
      innerWidth,
      visualHeight: vv?.height,
      visualOffsetTop: vv?.offsetTop,
      baselineHeight: baselines[orientation] || innerHeight,
      editableFocused,
      compactThresholdPx,
    });

    const root = document.documentElement;
    if (state.viewportHeight > 0) {
      root.style.setProperty('--app-vh', `${state.viewportHeight}px`);
    }
    root.style.setProperty('--app-vvk-offset-top', `${state.offsetTop}px`);
    root.setAttribute('data-keyboard-open', state.keyboardOpen ? 'true' : 'false');
    root.setAttribute('data-compact-height', state.compactHeight ? 'true' : 'false');

    if (triggerScrollIfNewlyOpen && !wasKeyboardOpen && state.keyboardOpen && editableFocused) {
      scrollFocusedElementIntoView(active as HTMLElement);
    }
    wasKeyboardOpen = state.keyboardOpen;
  };

  const handleViewportChange = () => sync(true);

  const handleFocusIn = (event: FocusEvent) => {
    if (focusOutTimer) {
      clearTimeout(focusOutTimer);
      focusOutTimer = null;
    }
    const target = event.target instanceof Element ? event.target : document.activeElement;
    if (!isEditableElement(target)) {
      sync(false);
      return;
    }
    sync(false);
    if (scrollTimer) clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      sync(false);
      if (document.activeElement === target) {
        const root = document.documentElement;
        const isOpenOrCompact =
          root.getAttribute('data-keyboard-open') === 'true' ||
          root.getAttribute('data-compact-height') === 'true';
        if (isOpenOrCompact) {
          scrollFocusedElementIntoView(target);
        }
      }
    }, scrollDelayMs);
  };

  const handleFocusOut = () => {
    if (focusOutTimer) clearTimeout(focusOutTimer);
    focusOutTimer = setTimeout(() => sync(false), 120);
  };

  sync(false);
  window.addEventListener('resize', handleViewportChange);
  window.visualViewport?.addEventListener('resize', handleViewportChange);
  window.visualViewport?.addEventListener('scroll', handleViewportChange);
  document.addEventListener('focusin', handleFocusIn, true);
  document.addEventListener('focusout', handleFocusOut, true);

  return () => {
    if (scrollTimer) clearTimeout(scrollTimer);
    if (focusOutTimer) clearTimeout(focusOutTimer);
    window.removeEventListener('resize', handleViewportChange);
    window.visualViewport?.removeEventListener('resize', handleViewportChange);
    window.visualViewport?.removeEventListener('scroll', handleViewportChange);
    document.removeEventListener('focusin', handleFocusIn, true);
    document.removeEventListener('focusout', handleFocusOut, true);
  };
};
