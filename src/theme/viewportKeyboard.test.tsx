import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import { ThemeModeProvider } from './ThemeModeProvider';
import {
  computeViewportKeyboardState,
  initViewportKeyboardAdapter,
  isEditableElement,
} from './viewportKeyboard';

describe('viewportKeyboard helpers', () => {
  it('detects editable elements accurately', () => {
    const textInput = document.createElement('input');
    textInput.type = 'text';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    const textarea = document.createElement('textarea');
    const div = document.createElement('div');
    div.setAttribute('contenteditable', 'true');

    expect(isEditableElement(textInput)).toBe(true);
    expect(isEditableElement(checkbox)).toBe(false);
    expect(isEditableElement(textarea)).toBe(true);
    expect(isEditableElement(div)).toBe(true);
    expect(isEditableElement(null)).toBe(false);
  });

  it('computes open keyboard state when visualViewport shrinks by ~70% on landscape tablet', () => {
    const closed = computeViewportKeyboardState({
      innerWidth: 1280,
      innerHeight: 800,
      visualHeight: 800,
      baselineHeight: 800,
      editableFocused: false,
    });
    expect(closed).toEqual({
      viewportHeight: 800,
      offsetTop: 0,
      keyboardOpen: false,
      compactHeight: false,
    });

    const openVisual = computeViewportKeyboardState({
      innerWidth: 1280,
      innerHeight: 800,
      visualHeight: 240,
      visualOffsetTop: 12,
      baselineHeight: 800,
      editableFocused: true,
    });
    expect(openVisual).toEqual({
      viewportHeight: 240,
      offsetTop: 12,
      keyboardOpen: true,
      compactHeight: true,
    });
  });

  it('computes open keyboard state under interactive-widget=resizes-content when innerHeight also shrinks', () => {
    const openResized = computeViewportKeyboardState({
      innerWidth: 1280,
      innerHeight: 260,
      visualHeight: 260,
      baselineHeight: 800,
      editableFocused: true,
    });
    expect(openResized.keyboardOpen).toBe(true);
    expect(openResized.compactHeight).toBe(true);
    expect(openResized.viewportHeight).toBe(260);
  });
});

describe('initViewportKeyboardAdapter DOM & ThemeModeProvider integration', () => {
  const originalVisualViewport = window.visualViewport;
  const originalInnerWidth = window.innerWidth;
  const originalInnerHeight = window.innerHeight;
  const originalMatchMedia = window.matchMedia;

  let mockVisualViewport: EventTarget & { height: number; offsetTop: number };

  beforeEach(() => {
    vi.useFakeTimers();
    mockVisualViewport = Object.assign(new EventTarget(), {
      height: 800,
      offsetTop: 0,
    });
    Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: 1280 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, writable: true, value: 800 });
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      writable: true,
      value: mockVisualViewport,
    });
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
    document.documentElement.removeAttribute('data-keyboard-open');
    document.documentElement.removeAttribute('data-compact-height');
    document.documentElement.style.removeProperty('--app-vh');
    document.documentElement.style.removeProperty('--app-vvk-offset-top');
  });

  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: originalInnerWidth,
    });
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      writable: true,
      value: originalInnerHeight,
    });
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      writable: true,
      value: originalVisualViewport,
    });
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
  });

  it('tracks visualViewport compression and centers focused inputs in dialogs', () => {
    const input = document.createElement('input');
    input.type = 'text';
    const scrollIntoViewMock = vi.fn();
    input.scrollIntoView = scrollIntoViewMock;
    document.body.appendChild(input);

    const cleanup = initViewportKeyboardAdapter({ scrollDelayMs: 100 });
    expect(document.documentElement.getAttribute('data-keyboard-open')).toBe('false');
    expect(document.documentElement.style.getPropertyValue('--app-vh')).toBe('800px');

    input.focus();
    fireEvent.focusIn(input);

    mockVisualViewport.height = 240;
    mockVisualViewport.offsetTop = 8;
    act(() => {
      mockVisualViewport.dispatchEvent(new Event('resize'));
    });

    expect(document.documentElement.getAttribute('data-keyboard-open')).toBe('true');
    expect(document.documentElement.getAttribute('data-compact-height')).toBe('true');
    expect(document.documentElement.style.getPropertyValue('--app-vh')).toBe('240px');
    expect(document.documentElement.style.getPropertyValue('--app-vvk-offset-top')).toBe('8px');
    expect(scrollIntoViewMock).toHaveBeenCalledWith({
      block: 'center',
      inline: 'nearest',
      behavior: 'smooth',
    });

    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(scrollIntoViewMock).toHaveBeenCalledTimes(2);

    // Keyboard closes cleanly
    mockVisualViewport.height = 800;
    mockVisualViewport.offsetTop = 0;
    input.blur();
    fireEvent.focusOut(input);
    act(() => {
      mockVisualViewport.dispatchEvent(new Event('resize'));
      vi.advanceTimersByTime(150);
    });
    expect(document.documentElement.getAttribute('data-keyboard-open')).toBe('false');
    expect(document.documentElement.style.getPropertyValue('--app-vh')).toBe('800px');

    cleanup();
    input.remove();
  });

  it('wires viewport adapter inside ThemeModeProvider around MUI Dialog', () => {
    render(
      <ThemeModeProvider>
        <Dialog open>
          <DialogTitle>Collect Event Payment</DialogTitle>
          <DialogContent>
            <input aria-label="Amount" type="text" />
          </DialogContent>
          <DialogActions>
            <Button>Cancel</Button>
            <Button variant="contained">Save</Button>
          </DialogActions>
        </Dialog>
      </ThemeModeProvider>,
    );

    const amountInput = screen.getByLabelText('Amount');
    const scrollSpy = vi.fn();
    amountInput.scrollIntoView = scrollSpy;

    amountInput.focus();
    fireEvent.focusIn(amountInput);
    mockVisualViewport.height = 250;
    act(() => {
      mockVisualViewport.dispatchEvent(new Event('resize'));
      vi.advanceTimersByTime(200);
    });

    expect(document.documentElement.getAttribute('data-keyboard-open')).toBe('true');
    expect(document.documentElement.style.getPropertyValue('--app-vh')).toBe('250px');
    expect(scrollSpy).toHaveBeenCalled();
  });
});
