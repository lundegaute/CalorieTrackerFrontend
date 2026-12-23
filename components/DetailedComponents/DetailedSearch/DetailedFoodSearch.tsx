import { TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DetailedFoodDTO } from "@/Types/DetailedTypes";
import { fetchDetailedPost } from "@/Fetch/fetchDetailedPost";
import { useDebounce } from "@/hooks/useDebounce";

const MIN_SEARCH_LENGTH = 3;

interface DetailedFoodSearchProps {
    setFoodFromSearch: (data: DetailedFoodDTO[]) => void;
}

export default function DetailedFoodSearch({ setFoodFromSearch }: DetailedFoodSearchProps) {
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search);
    const canSearch = debouncedSearch.length >= MIN_SEARCH_LENGTH;

    const { data: apiResponse, error } = useQuery({
        queryKey: ["detailedFoodSearch", debouncedSearch],
        queryFn: async () => {
            const response = await fetchDetailedPost<DetailedFoodDTO[], string>("/api/DetailedMealPlans/Search", debouncedSearch);
            if (!response.isSuccess) throw new Error(response.errors[0]);
            return response;
        },
        enabled: canSearch,
        retry: 0,
    });

    useEffect(() => {
        if (!canSearch) setFoodFromSearch([]);
        else if (apiResponse?.data) setFoodFromSearch(apiResponse.data);
    }, [canSearch, apiResponse, setFoodFromSearch]);

    return (
        <TextField
            variant="standard"
            label="Search Foods"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            error={!!error}
            helperText={error?.message}
        />
    );
}