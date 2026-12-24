'use client';
import { useCallback } from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

interface toggleButtonProps {
    names: string[];
    value: string;
    setFunction: (value: string) => void;
    isDisabled?: boolean;
}

export function ToggleButtons({ names, value, setFunction, isDisabled = false }: toggleButtonProps) {

    const handleChange = (event: React.MouseEvent<HTMLElement>, newValue: string | null) => {
        if (newValue) setFunction(newValue);
    };

    return (
        <div>
            <ToggleButtonGroup
                disabled={isDisabled}
                color="primary"
                value={value}
                exclusive
                onChange={handleChange}
            >
                {names.map((name: string) => (
                    <ToggleButton key={name} value={name} sx={{ color: 'text.primary' }}>{name}</ToggleButton>
                ))}
            </ToggleButtonGroup>
        </div>
    );
}
