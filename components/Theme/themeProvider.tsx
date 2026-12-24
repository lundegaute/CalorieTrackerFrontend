"use client";
import { createContext, PropsWithChildren, useContext, useMemo, useState } from "react";
import { CssBaseline } from "@mui/material";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { createMuiTheme } from "./themeConfig";
import { AppTheme, getTheme, THEME_COOKIE, toCssVariables } from "./themes";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

interface ThemeContextValue {
    theme: AppTheme;
    selectTheme: (theme: AppTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useAppTheme() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useAppTheme must be used inside ThemeProvider");
    return context;
}

function ThemeProvider({ initialThemeId, children }: PropsWithChildren<{ initialThemeId: string }>) {
    const [theme, setTheme] = useState(() => getTheme(initialThemeId));
    const muiTheme = useMemo(() => createMuiTheme(theme), [theme]);

    const selectTheme = (newTheme: AppTheme) => {
        const variables = Object.entries(toCssVariables(newTheme));
        variables.forEach(([name, value]) => {
            document.documentElement.style.setProperty(name, value);
        });
        document.documentElement.dataset.mode = newTheme.mode;
        document.cookie = `${THEME_COOKIE}=${newTheme.id}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`;
        setTheme(newTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, selectTheme }}>
            <MuiThemeProvider theme={muiTheme}>
                <CssBaseline />
                {children}
            </MuiThemeProvider>
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;