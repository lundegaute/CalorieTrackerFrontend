import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { Button, MenuItem, TextField } from '@mui/material';
import { FormEvent, useState } from 'react';
import { FieldConfig } from '@/Types/BookTypes';

interface IGeneralForm<T> {
    title: string;
    fields: FieldConfig<T>[];
    onSubmit: (values: T) => void;
    submitLabel?: string;
}

// Inputs always hold strings, so convert to the type the field is configured with.
// Empty fields become null.
function parseValue<T>(field: FieldConfig<T>, raw: string) {
    const value = raw.trim();
    if (value === '') return null;
    if (field.type === 'number') return Number(value);
    if (field.type === 'select')
        return field.options?.find((o) => String(o.value) === value)?.value ?? null;
    return value; // Date inputs already give 'YYYY-MM-DD'
}

export function GeneralForm<T extends object>({
    title,
    fields,
    onSubmit,
    submitLabel = "Save",
}: IGeneralForm<T>) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [values, setValues] = useState<Record<string, string>>(() =>
        Object.fromEntries(fields.map((f) => [f.name, '']))
    );

    const handleForm = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const parsed = Object.fromEntries(
            fields.map((f) => [f.name, parseValue(f, values[f.name])])
        );
        onSubmit(parsed as T);
    };

    return (
        <div className="border rounded-lg p-3">
            
            <div className="flex items-center justify-between cursor-pointer" onClick={() => setIsExpanded(!isExpanded)} >
                <h3 className="text-sm font-medium">{title}</h3>
                {isExpanded ? <ExpandLess /> : <ExpandMore />}
            </div>

            {/* Animating grid rows 0fr -> 1fr fits any number of fields, unlike a fixed max height */}
            <div
                className={`grid transition-all duration-300 ${isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                inert={!isExpanded}
            >
                <div className="overflow-hidden min-h-0">
                    <form onSubmit={handleForm} className="flex flex-col gap-3 pt-4" >
                        {fields.map((f) => (
                            <TextField
                                key={f.name}
                                required={f.required}
                                label={f.label}
                                size="small"
                                variant="outlined"
                                select={f.type === 'select'}
                                type={f.type === 'number' || f.type === 'date' ? f.type : 'text'}
                                slotProps={f.type === 'date' ? { inputLabel: { shrink: true } } : undefined}
                                name={f.name}
                                value={values[f.name]}
                                onChange={(e) =>
                                    setValues({
                                        ...values,
                                        [f.name]: e.target.value,
                                    })
                                }
                            >
                                {f.options?.map((o) => (
                                    <MenuItem key={o.value} value={String(o.value)}>
                                        {o.label}
                                    </MenuItem>
                                ))}
                            </TextField>
                        ))}
                        <Button variant="contained" type="submit">
                            {submitLabel}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
