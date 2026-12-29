import { InfoDropdown } from '@/components/UI/InfoDropdown';
import styles from './ChecklistPage.module.css';
import { CodeExample } from '@/components/UI/CodeExample';
import { ExampleCode } from './ExampleCode';
import { DropdownExample } from '@/components/Examples/MUI/DropdownExample';

export default function ChecklistsPage() {
    return (
        <div className={styles.checklistPageContainer}>
            <h1 className={styles.checklistPageTitle}>Checklists</h1>
            <InfoDropdown title="Creating a dropdown with MUI">
                <CodeExample
                    title="1. Set it up"
                    code={ExampleCode.MuiDropdownStep1}
                    preview={<DropdownExample />}
                    notes={[
                        {
                            term: 'FormControl',
                            text: 'connects the label to the dropdown.',
                        },
                        {
                            term: 'labelId',
                            text: 'must match the id on InputLabel.',
                        },
                        {
                            term: 'label',
                            text: 'makes room for the label in the border.',
                        },
                        {
                            term: 'MenuItem',
                            text: 'is one option. The user sees the text, and your code gets value.',
                        },
                    ]}
                />
                <CodeExample
                    title="2. Set the value to the selected one"
                    code={ExampleCode.MuiDropdownStep2}
                    preview={<DropdownExample />}
                    notes={[
                        {
                            term: 'useState<Genre>()',
                            text: 'This state expects an object of type Genre',
                        },
                        {
                            term: 'event.target.value',
                            text: 'is the value of the clicked MenuItem.',
                        },
                    ]}
                />
            </InfoDropdown>

                {/* ------------------- Route.ts example ----------------------- */}
                        <InfoDropdown title="Calling the backend from route.ts">
                <CodeExample
                    title="1. Create a shared helper"
                    code={ExampleCode.RouteHelper}
                    notes={[
                        { term: 'req.method', text: 'reuses the method from the browser, so one helper covers them all.' },
                        { term: 'body || undefined', text: 'sends no body when it is empty, as in a GET.' },
                        { term: 'res.ok', text: 'is true for status 200-299. fetch does not throw on 404 or 500.' },
                        { term: '204', text: 'means success without content, so there is no JSON to read.' },
                        { term: 'catch', text: 'runs if the backend is down or the answer is not valid JSON.' },
                    ]}
                />
                <CodeExample
                    title="2. Use it in a route"
                    code={ExampleCode.RouteBooks}
                    notes={[
                        { term: 'GET / POST', text: 'the function name decides which HTTP method it handles.' },
                        { term: 'API_ENDPOINTS', text: 'keeps all backend URLs in one place.' },
                    ]}
                />
                <CodeExample
                    title="3. Use an id from the URL"
                    code={ExampleCode.RouteBookById}
                    notes={[
                        { term: '[id]', text: 'is a folder name. Next.js puts that part of the URL in params.' },
                        { term: 'await params', text: 'is needed because params is a Promise from Next.js 15.' },
                        { term: 'encodeURIComponent', text: 'makes the id safe to use in a URL.' },
                    ]}
                />
            </InfoDropdown>  
             
        </div>
    );
}
