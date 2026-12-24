import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import styles from './layout.module.css';
import { cookies } from 'next/headers';
import ThemeMenu from '@/components/Theme/ThemeMenu';
import {
    getTheme,
    THEME_COOKIE,
    toCssVariables,
} from '@/components/Theme/themes';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ThemeProvider from '@/components/Theme/themeProvider';
import QueryProvider from '@/components/Tanstack/tanstackProvider';
import AddUserToAuthStore from '@/components/Zustand/AuthStore/AddUserToAuthStore';
import NavigationLoadingOverlay from '@/components/UI/NavigationLoadingOverlay';


const inter = Inter({ subsets: ['latin'], weight: ['400', '700', '900'] });


export const metadata: Metadata = {
    title: 'Calorie Tracker',
    description: 'Create, track, and manage your meals with ease.',
};

export default async function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    const cookieStore = await cookies();
    const theme = getTheme(cookieStore.get(THEME_COOKIE)?.value);
    return (
        <html lang="en" data-mode={theme.mode} style={toCssVariables(theme)}>
            <body className={`${inter.className} ${styles.body}`}>
                <ThemeProvider initialThemeId={theme.id}>
                    <QueryProvider>
                        <AddUserToAuthStore />
                        <NavigationLoadingOverlay />
                        <Header />
                        <main className={styles.main}>{children}</main>
                        <Footer />
                        <ThemeMenu />
                    </QueryProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
