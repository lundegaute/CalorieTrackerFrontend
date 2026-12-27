

export type BookDto = {
    id: number,
    title: string,
    author: AuthorDto,
    genre: GenreDto,
    series: string | null,
    pages: number,
    startedReading: Date | null,
    endedReading: Date | null,
    releaseYear: number,
    hex: string
}

export type AuthorDto = {
    authorId: number,
    firstName: string,
    lastName: string,
    birth: string | null,
    webUrl: string | null,
}

export type GenreDto = {
    genreId: number,
    name: string
}

export type UpdateBookRequest = {
    bookId: number,
    title: string,
    authorId: number,
    genreId: number,
    series: string | null,
    pages: number,
    startedReading: string | null,
    endedReading: string | null,
    releaseYear: number,
    hex: string,
}

export type UpdateBookColorRequest = {
    bookId: number,
    hex: string
}

export type AddBookRequest = {
    title: string,
    authorId: number,
    genreId: number,
    series: string | null,
    pages: number,
    startedReading: string | null,
    endedReading: string | null,
    releaseYear: number,
}

export type fieldType = 'string' | 'date' | 'number' | 'select';

export type SelectOption = {
    value: number | string,
    label: string,
}

export interface FieldConfig<T> {
    name: keyof T & string;
    label: string;
    type: fieldType;
    required?: boolean;
    options?: SelectOption[]; // Only used when type is 'select'
}