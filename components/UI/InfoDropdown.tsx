'use client';
import { ReactNode, useState } from 'react';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import styles from './InfoDropdown.module.css';

interface InfoDropdownProps {
    title: string;
    children: ReactNode;
}

export function InfoDropdown({ title, children }: InfoDropdownProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className={styles.container}>
            <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setIsExpanded((prev) => !prev)}
                className={styles.header}
            >
                <span className={styles.title}>{title}</span>
                {isExpanded ? <ExpandLess /> : <ExpandMore />}
            </button>

            <div
                className={`${styles.content} ${isExpanded ? styles.expanded : ''}`}
                inert={!isExpanded}
            >
                <div className={styles.clip}>
                    <div className={styles.body}>{children}</div>
                </div>
            </div>
        </div>
    );
}