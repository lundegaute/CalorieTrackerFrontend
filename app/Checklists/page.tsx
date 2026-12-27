import { InfoDropdown } from "@/components/UI/InfoDropdown";
import styles from "./ChecklistPage.module.css"
import { CodeBlock } from "@/components/UI/CodeBlock";
import { CodeExample } from "@/components/UI/CodeExample";

export default function ChecklistsPage() {
    const setValueExample = `const [selectedId, setSelectedId] = useState('');

const handleChange = (event: SelectChangeEvent) => {
    setSelectedId(event.target.value);
};`;
    const MuiDropDownExampleCode = `'use client';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

export function GenreDropdown() {
    return (
        <FormControl fullWidth size="small">
            <InputLabel id="genre-label">Genre</InputLabel>
            <Select labelId="genre-label" label="Genre" defaultValue="">
                <MenuItem value="1">Fantasy</MenuItem>
                <MenuItem value="2">Sci-Fi</MenuItem>
            </Select>
        </FormControl>
    );
}`

    return (
        <div className={styles.checklistPageContainer}>
            <h1 className={styles.checklistPageTitle}>Checklists</h1>
            <InfoDropdown title="Creating a dropdown with MUI">
                <CodeExample
                    title="1. Set it up"
                    code={MuiDropDownExampleCode}
                    notes={[
                        { term: 'FormControl', text: 'connects the label to the dropdown.' },
                        { term: 'labelId', text: 'must match the id on InputLabel.' },
                        { term: 'label', text: 'makes room for the label in the border.' },
                        { term: 'MenuItem', text: 'is one option. The user sees the text, and your code gets value.' },
                    ]}
                />
                <CodeExample
                    title="2. Set the value to the selected one"
                    code={setValueExample}
                    notes={[
                        { term: "useState('')", text: 'means nothing is selected yet.' },
                        { term: 'event.target.value', text: 'is the value of the clicked MenuItem.' },
                    ]}
                />
            </InfoDropdown>
        </div>
    );
}