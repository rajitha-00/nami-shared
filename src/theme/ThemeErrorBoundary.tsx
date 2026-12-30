import { Component, type ErrorInfo, type ReactNode } from 'react';
import { STORAGE_KEYS } from '../constants/storage-keys';

export interface ThemeErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface ThemeErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Self-contained React ErrorBoundary around ThemeModeProvider / app shells.
 * Uses pure inline styles so a malformed theme token or portal crash cannot
 * crash the fallback UI itself or leave a blank white screen.
 */
export class ThemeErrorBoundary extends Component<
  ThemeErrorBoundaryProps,
  ThemeErrorBoundaryState
> {
  state: ThemeErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ThemeErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Theme / UI boundary caught render error:', error, info);
  }

  private handleRetry = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  private handleResetThemeAndReload = (): void => {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.THEME_MODE);
      window.localStorage.removeItem('hotelos.brand_color');
      document.documentElement.setAttribute('data-theme', 'light');
      document.documentElement.classList.remove('mui-dark');
    } catch {
      // Ignore storage access errors in restricted browsers.
    }
    this.props.onReset?.();
    try {
      window.location.reload();
    } catch {
      this.setState({ hasError: false, errorMessage: '' });
    }
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isDark =
      typeof document !== 'undefined' &&
      (document.documentElement.getAttribute('data-theme') === 'dark' ||
        document.documentElement.classList.contains('mui-dark'));

    return (
      <div
        role="alert"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
          color: isDark ? '#F8FAFC' : '#0F172A',
          fontFamily: 'Quicksand, Inter, system-ui, sans-serif',
        }}
      >
        <div
          style={{
            maxWidth: 440,
            width: '100%',
            padding: 24,
            borderRadius: 12,
            border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(15,23,42,0.12)',
            backgroundColor: isDark ? '#111827' : '#FFFFFF',
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: '1.15rem', fontWeight: 700 }}>
            {this.props.fallbackTitle || 'Something went wrong while rendering the interface'}
          </h2>
          <p
            style={{
              margin: '0 0 18px',
              fontSize: '0.875rem',
              color: isDark ? '#94A3B8' : '#475569',
            }}
          >
            {this.state.errorMessage || 'Please retry or reset display preferences.'}
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={this.handleRetry}
              style={{
                padding: '8px 16px',
                borderRadius: 6,
                border: isDark ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(15,23,42,0.2)',
                backgroundColor: 'transparent',
                color: isDark ? '#F8FAFC' : '#0F172A',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Try Again
            </button>
            <button
              type="button"
              onClick={this.handleResetThemeAndReload}
              style={{
                padding: '8px 16px',
                borderRadius: 6,
                border: 'none',
                backgroundColor: '#007AFF',
                color: '#FFFFFF',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Reset Theme &amp; Reload
            </button>
          </div>
        </div>
      </div>
    );
  }
}
