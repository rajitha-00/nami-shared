import { Component, type ErrorInfo, type ReactNode } from 'react';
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
export declare class ThemeErrorBoundary extends Component<ThemeErrorBoundaryProps, ThemeErrorBoundaryState> {
    state: ThemeErrorBoundaryState;
    static getDerivedStateFromError(error: Error): ThemeErrorBoundaryState;
    componentDidCatch(error: Error, info: ErrorInfo): void;
    private handleRetry;
    private handleResetThemeAndReload;
    render(): ReactNode;
}
export {};
