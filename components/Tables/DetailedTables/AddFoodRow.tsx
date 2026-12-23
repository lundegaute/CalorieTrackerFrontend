import { ChangeEvent, useState } from "react";
import { Button, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CreateIcon from "@mui/icons-material/Create";
import { DetailedFoodDTO } from "@/Types/DetailedTypes";
import styles from "./DetailedTable.module.css";

interface AddFoodRowProps {
    food: DetailedFoodDTO;
    AddFoodToMeal: (item: DetailedFoodDTO, quantity: number) => void;
}

export default function AddFoodRow({ food, AddFoodToMeal }: AddFoodRowProps) {
    const [quantity, setQuantity] = useState<number | "">(100);
    const grams = quantity === "" ? 0 : quantity;

    const handleQuantityChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const parsed = parseFloat(e.target.value);
        setQuantity(Number.isNaN(parsed) ? "" : parsed);
    };

    const getNutrient = (nutrientId: string) =>
        food.constituents.find((nutrient) => nutrient.nutrientId === nutrientId)?.quantity ?? 0;

    return (
        <tr>
            <td className={styles.name}>{food.foodName}</td>
            <td className={styles.number}>
                <div className="flex items-center justify-center gap-1">
                    <TextField
                        variant="standard"
                        className={styles.gramsInput}
                        type="number"
                        size="small"
                        value={quantity}
                        onChange={handleQuantityChange}
                    />
                    <CreateIcon fontSize="inherit" />
                </div>
            </td>
            <td className={styles.number}>{food.calories}</td>
            <td className={styles.number}>{getNutrient("Protein")}</td>
            <td className={styles.number}>{getNutrient("Karbo")}</td>
            <td className={styles.number}>{getNutrient("Fett")}</td>
            <td>
                <Button
                    variant="text"
                    aria-label={`Add ${food.foodName}`}
                    disabled={grams <= 0}
                    onClick={() => AddFoodToMeal(food, grams)}
                >
                    <AddIcon />
                </Button>
            </td>
        </tr>
    );
}