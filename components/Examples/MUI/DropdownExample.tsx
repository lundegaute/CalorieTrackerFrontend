'use client';
import {
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    SelectChangeEvent,
} from '@mui/material';
import { useState } from 'react';
import styles from './DropdownExample.module.css';

interface Genre {
    id: number;
    name: string;
}

export function DropdownExample() {
    const [activeGenre, setActiveGenre] = useState<Genre>();
    const mockData = [
        {
            id: 1,
            name: 'Fantasy',
        },
        {
            id: 2,
            name: 'Science Fiction',
        },
    ];

    const handleChange = (event: SelectChangeEvent<number>) => {
        const selectedGenre = mockData.find(
            (genre) => genre.id === event.target.value
        );
        setActiveGenre(selectedGenre);
    };

    return (
        <div className={styles.container}>
            <FormControl fullWidth size="small">
                <InputLabel id="dropdownExample">Genre</InputLabel>
                <Select
                    labelId="dropdownExample"
                    label="Genre"
                    value={activeGenre?.id ?? ''}
                    onChange={handleChange}
                >
                    {mockData.map((genre) => (
                        <MenuItem key={genre.id} value={genre.id}>
                            {genre.name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <p>
                Value: {activeGenre?.id}; Genre: {activeGenre?.name}
            </p>
        </div>
    );
}
