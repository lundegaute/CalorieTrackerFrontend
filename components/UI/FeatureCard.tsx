'use client';
import { KeyboardEvent, useState } from 'react';
import { StatusDot } from './StatusDot';
import styles from './FeatureCard.module.css';

const statusUI = {
    done: { color: 'bg-emerald-500', label: 'Done', next: 'planned' },
    planned: { color: 'bg-rose-500', label: 'Planned', next: 'wip' },
    wip: { color: 'bg-amber-400', label: 'In Progress', next: 'done' },
} as const;

interface FeatureCardProps {
    title: string;
    description: string;
    status: keyof typeof statusUI;
    isClickable?: boolean;
}

export function FeatureCard({ title, description, status, isClickable = false }: FeatureCardProps) {
    const [activeStatus, setActiveStatus] = useState(status);
    const { color, label, next } = statusUI[activeStatus];

    const goToNextStatus = () => setActiveStatus(next);

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        goToNextStatus();
    };

    const clickProps = isClickable
        ? { role: 'button', tabIndex: 0, onClick: goToNextStatus, onKeyDown: handleKeyDown }
        : {};

    return (
        <div className={`${styles.card} ${isClickable ? styles.clickable : ''}`} {...clickProps}>
            <div className="flex items-center gap-2 mb-2">
                <StatusDot className={color} />
                <span className={styles.status}>{label}</span>
            </div>
            <h4 className={styles.title}>{title}</h4>
            <p className={styles.description}>{description}</p>
        </div>
    );
}