import { codeToHtml } from 'shiki';
import styles from './CodeBlock.module.css';
interface CodeBlockProps {
    code: string;
}

export async function CodeBlock({ code }: CodeBlockProps) {
    const html = await codeToHtml(code, { lang: 'tsx', theme: 'dark-plus' });
    return <div className={styles.codeBlock} dangerouslySetInnerHTML={{ __html: html }} />;
}