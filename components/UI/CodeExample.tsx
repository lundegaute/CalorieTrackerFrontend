import type { ReactNode } from 'react';
import { CodeBlock } from './CodeBlock';
import { DarkPreviewTheme } from './DarkPreviewTheme';
import styles from './CodeExample.module.css';

interface CodeNote {
    term: string;
    text: string;
}

interface CodeExampleProps {
    title: string;
    code: string;
    notes: CodeNote[];
    preview?: ReactNode;
}

export function CodeExample({ title, code, notes, preview }: CodeExampleProps) {
    return (
        <section className={styles.example}>
            <h3 className={styles.title}>{title}</h3>

            <div className={styles.columns}>
                <div className={styles.codeColumn}>
                    <CodeBlock code={code} />
                </div>

                {preview && (
                    <div className={styles.preview}>
                        <DarkPreviewTheme>{preview}</DarkPreviewTheme>
                    </div>
                )}
            </div>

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
