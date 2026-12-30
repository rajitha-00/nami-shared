import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Button from '@mui/material/Button';
import { ThemeModeProvider, useThemeMode } from './ThemeModeProvider';
import { ThemeErrorBoundary } from './ThemeErrorBoundary';

describe('ThemeModeProvider & ThemeErrorBoundary', () => {
  it('handles rapid Light -> Dark -> Light toggles without throwing or losing sync', () => {
    const ToggleHarness = () => {
      const { mode, toggleMode } = useThemeMode();
      return (
        <Button onClick={toggleMode} data-testid="toggle-theme-btn">
          {mode}
        </Button>
      );
    };

    render(
      <ThemeModeProvider>
        <ToggleHarness />
      </ThemeModeProvider>,
    );

    const btn = screen.getByTestId('toggle-theme-btn');
    const initial = btn.textContent;
    for (let i = 0; i < 6; i += 1) {
      fireEvent.click(btn);
    }
    expect(btn.textContent).toBe(initial);
    fireEvent.click(btn);
    expect(btn.textContent).toBe(initial === 'light' ? 'dark' : 'light');
  });

  it('catches render errors cleanly in ThemeErrorBoundary instead of white-screening', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const BrokenChild = () => {
      throw new Error('Simulated theme token crash');
    };

    render(
      <ThemeErrorBoundary>
        <BrokenChild />
      </ThemeErrorBoundary>,
    );

    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.getByText(/Simulated theme token crash/i)).toBeTruthy();
    spy.mockRestore();
  });
});
