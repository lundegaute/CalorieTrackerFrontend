'use client';

import { useState } from 'react';
import { useAppTheme } from './themeProvider';
import { themes } from './themes';
import styles from './ThemeMenu.module.css';

export default function ThemeMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const { theme: activeTheme, selectTheme } = useAppTheme();

    return (
        <div className={styles.menu}>
            {isOpen && (
                <div className={styles.panel}>
                    {themes.map((theme) => (
                        <button
                            key={theme.id}
                            type="button"
                            className={styles.circle}
                            style={{ background: `linear-gradient(135deg, ${theme.colors.bgTo} 50%, ${theme.colors.accent} 50%)` }}
                            onClick={() => selectTheme(theme)}
                            aria-label={`Use the ${theme.name} theme`}
                            aria-pressed={theme.id === activeTheme.id}
                            title={theme.name}
                        />
                    ))}
                </div>
            )}
            <button type="button" className={styles.toggle} onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
                Colors
            </button>
        </div>
    );
}