import type { CSSProperties } from 'react';

export interface AppTheme {
    id: string;
    name: string;
    mode: 'dark' | 'light';
    colors: {
        bgFrom: string;
        bgVia: string;
        bgTo: string;
        accent: string;
        text: string;
        cardBg: string;
        cardBorder: string;
    };
}

export const THEME_COOKIE = 'theme';

export const themes: AppTheme[] = [
    {
        id: 'emerald',
        name: 'Emerald',
        mode: 'dark',
        colors: {
            bgFrom: '#0f172a',
            bgVia: '#1e293b',
            bgTo: '#065f46',
            accent: '#34d399',
            text: '#f1f5f9',
            cardBg: 'rgba(255, 255, 255, 0.05)',
            cardBorder: 'rgba(255, 255, 255, 0.1)',
        },
    },
    {
        id: 'ocean',
        name: 'Ocean',
        mode: 'dark',
        colors: {
            bgFrom: '#0f172a',
            bgVia: '#1e3a5f',
            bgTo: '#1e40af',
            accent: '#60a5fa',
            text: '#f1f5f9',
            cardBg: 'rgba(255, 255, 255, 0.05)',
            cardBorder: 'rgba(255, 255, 255, 0.1)',
        },
    },
    {
        id: 'dark',
        name: 'Dark',
        mode: 'dark',
        colors: {
            bgFrom: '#0a0a0a',
            bgVia: '#171717',
            bgTo: '#262626',
            accent: '#a3a3a3',
            text: '#f5f5f5',
            cardBg: 'rgba(255, 255, 255, 0.05)',
            cardBorder: 'rgba(255, 255, 255, 0.1)',
        },
    },
    {
        id: 'light',
        name: 'Light',
        mode: 'light',
        colors: {
            bgFrom: '#f8fafc',
            bgVia: '#f1f5f9',
            bgTo: '#e2e8f0',
            accent: '#047857',
            text: '#0f172a',
            cardBg: 'rgba(255, 255, 255, 0.7)',
            cardBorder: 'rgba(15, 23, 42, 0.15)',
        },
    },
    {
        id: 'dark-grey',
        name: 'Dark Grey',
        mode: 'dark',
        colors: {
            bgFrom: '#262626',
            bgVia: '#262626',
            bgTo: '#262626',
            accent: '#fbbf24',
            text: '#f5f5f5',
            cardBg: 'rgba(255, 255, 255, 0.05)',
            cardBorder: 'rgba(255, 255, 255, 0.1)',
        },
    },
    {
        id: 'light-grey',
        name: 'Light Grey',
        mode: 'light',
        colors: {
            bgFrom: '#e5e5e5',
            bgVia: '#e5e5e5',
            bgTo: '#e5e5e5',
            accent: '#1d4ed8',
            text: '#171717',
            cardBg: 'rgba(255, 255, 255, 0.6)',
            cardBorder: 'rgba(0, 0, 0, 0.15)',
        },
    },
        {
        id: 'mint',
        name: 'Mint',
        mode: 'light',
        colors: {
            bgFrom: '#f0fdf4',
            bgVia: '#dcfce7',
            bgTo: '#bbf7d0',
            accent: '#166534',
            text: '#052e16',
            cardBg: 'rgba(255, 255, 255, 0.6)',
            cardBorder: 'rgba(0, 0, 0, 0.12)',
        },
    },
    {
        id: 'sky',
        name: 'Sky',
        mode: 'light',
        colors: {
            bgFrom: '#f0f9ff',
            bgVia: '#e0f2fe',
            bgTo: '#bae6fd',
            accent: '#0369a1',
            text: '#082f49',
            cardBg: 'rgba(255, 255, 255, 0.6)',
            cardBorder: 'rgba(0, 0, 0, 0.12)',
        },
    },
    {
        id: 'blush',
        name: 'Blush',
        mode: 'light',
        colors: {
            bgFrom: '#fff1f2',
            bgVia: '#ffe4e6',
            bgTo: '#fecdd3',
            accent: '#be123c',
            text: '#4c0519',
            cardBg: 'rgba(255, 255, 255, 0.6)',
            cardBorder: 'rgba(0, 0, 0, 0.12)',
        },
    },
    {
        id: 'rose',
        name: 'Rose',
        mode: 'dark',
        colors: {
            bgFrom: '#0f172a',
            bgVia: '#1e293b',
            bgTo: '#9f1239',
            accent: '#fb7185',
            text: '#f1f5f9',
            cardBg: 'rgba(255, 255, 255, 0.05)',
            cardBorder: 'rgba(255, 255, 255, 0.1)',
        },
    },
];

export function getTheme(id?: string) {
    return themes.find((theme) => theme.id === id) ?? themes[0];
}

export function toCssVariables({ colors }: AppTheme): CSSProperties {
    return {
        '--app-bg-from': colors.bgFrom,
        '--app-bg-via': colors.bgVia,
        '--app-bg-to': colors.bgTo,
        '--app-accent': colors.accent,
        '--app-text': colors.text,
        '--app-card-bg': colors.cardBg,
        '--app-card-border': colors.cardBorder,
    } as CSSProperties;
}
