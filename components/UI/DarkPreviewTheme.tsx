'use client';
import { useMemo, type ReactNode } from 'react';
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';

export function DarkPreviewTheme({ children }: { children: ReactNode }) {
    const appTheme = useTheme();
    const accentColor = appTheme.palette.primary.main;

    const darkPreviewTheme = useMemo(
        () =>
            createTheme({
                palette: {
                    mode: 'dark',
                    primary: { main: accentColor },
                },
                components: {
                    MuiPopover: {
                        defaultProps: { disableScrollLock: true },
                    },
                    MuiOutlinedInput: {
                        styleOverrides: {
                            notchedOutline: {
                                borderColor:
                                    'color-mix(in srgb, var(--app-accent) 30%, transparent)',
                            },
                        },
                    },
                },
            }),
        [accentColor]
    );

    return <ThemeProvider theme={darkPreviewTheme}>{children}</ThemeProvider>;
}
