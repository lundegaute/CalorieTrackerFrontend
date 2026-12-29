export const ExampleCode = {
    MuiDropdownStep1: `'use client';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

export function GenreDropdown() {
    return (
        <FormControl fullWidth size="small">
            <InputLabel id="dropdownExample">Genre</InputLabel>
            <Select labelId="dropdownExample" label="Genre" defaultValue="" onChange={handleChange}>
                {mockData.map((genre) => (
                    <MenuItem value={genre.id}>{genre.name}</MenuItem>
                ))}
            </Select>
            <p>Active Id: {activeGenre?.id}, Active Name: {activeGenre?.name}</p>
        </FormControl>
    );
}`,
    MuiDropdownStep2: `const [activeGenre, setActiveGenre] = useState<Genre>();

const mockData = [
    { id: 1, name: 'Fantasy' },
    { id: 2, name: 'Science Fiction' },
];

const handleChange = (event: SelectChangeEvent<number>) => {
    const selectedGenre = mockData.find(
        (genre) => genre.id === event.target.value
    );
    setActiveGenre(selectedGenre);
};`,
    RouteHelper: `// lib/callBackend.ts
import { NextRequest, NextResponse } from 'next/server';
import { Fail } from '@/HelperFunctions/ApiResponseFail';

export async function callBackend(req: NextRequest, url: string) {
    // 1. Stop early if the user is not logged in
    const token = req.cookies.get('token')?.value;
    if (!token) return Fail(401, 'Not authenticated', 'Unauthorized');

    try {
        // 2. Forward the request to the backend
        const body = await req.text();

        const res = await fetch(url, {
            method: req.method,
            headers: {
                'Content-Type': 'application/json',
                Authorization: \`Bearer \${token}\`,
            },
            body: body || undefined,
        });

        // 3. Handle error responses
        if (res.status === 401) return Fail(401, 'Not authenticated', 'Unauthorized');
        if (!res.ok) return Fail(res.status, 'Error while calling the backend', 'Backend error');

        // 4. Return the answer
        if (res.status === 204) return new NextResponse(null, { status: 204 });
        return NextResponse.json(await res.json(), { status: res.status });
    } catch {
        // 5. No usable answer from the backend
        return Fail(502, 'Could not reach the server', 'Bad gateway');
    }
}`,
    RouteBooks: `// app/api/books/route.ts
import { NextRequest } from 'next/server';
import { API_ENDPOINTS } from '@/lib/constants';
import { callBackend } from '@/lib/callBackend';

export async function GET(req: NextRequest) {
    return callBackend(req, API_ENDPOINTS.BOOKS);
}

export async function POST(req: NextRequest) {
    return callBackend(req, API_ENDPOINTS.BOOKS);
}`,
    RouteBookById: `// app/api/books/[id]/route.ts
import { NextRequest } from 'next/server';
import { API_ENDPOINTS } from '@/lib/constants';
import { callBackend } from '@/lib/callBackend';

interface RouteContext {
    params: Promise<{ id: string }>;
}

export async function DELETE(req: NextRequest, { params }: RouteContext) {
    const { id } = await params;
    return callBackend(req, \`\${API_ENDPOINTS.BOOKS}/\${encodeURIComponent(id)}\`);
}`,
};
