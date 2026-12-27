import { AddBookRequest, AuthorDto, FieldConfig, GenreDto } from "@/Types/BookTypes";

export const getBookFormFields = (
    authors: AuthorDto[] = [],
    genres: GenreDto[] = []
): FieldConfig<AddBookRequest>[] => [
    {name: 'title', label: "Title", type: "string", required: true},
    {
        name: 'authorId',
        label: "Author",
        type: "select",
        required: true,
        options: authors.map((a) => ({ value: a.authorId, label: `${a.firstName} ${a.lastName}` })),
    },
    {
        name: 'genreId',
        label: "Genre",
        type: "select",
        required: true,
        options: genres.map((g) => ({ value: g.genreId, label: g.name })),
    },
    {name: 'series', label: "Series", type: "string"},
    {name: 'pages', label: "Pages", type: "number", required: true},
    {name: 'startedReading', label: "Started reading", type: "date"},
    {name: 'endedReading', label: "Finished reading", type: "date"},
    {name: 'releaseYear', label: "Release year", type: "number", required: true},
];
