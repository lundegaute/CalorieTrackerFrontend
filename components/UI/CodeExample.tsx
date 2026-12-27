import { CodeBlock } from './CodeBlock';
import styles from './CodeExample.module.css';

interface CodeNote {
    term: string;
    text: string;
}

interface CodeExampleProps {
    title: string;
    code: string;
    notes: CodeNote[];
}

export function CodeExample({ title, code, notes }: CodeExampleProps) {
    return (
        <section className={styles.example}>
            <h3 className={styles.title}>{title}</h3>
            <CodeBlock code={code} />
            <ul className={styles.notes}>
                {notes.map((note) => (
                    <li key={note.term}>
                        <code className={styles.term}>{note.term}</code>
                        {note.text}
                    </li>
                ))}
            </ul>
        </section>
    );
}