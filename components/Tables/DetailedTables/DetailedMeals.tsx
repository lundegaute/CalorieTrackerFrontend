import { DetailedMealDTO } from "@/Types/DetailedTypes";
import { Button, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { NewMealNameForm } from "@/components/SweetAlert/DetailedSweetAlert/NewMealNameForm";
import { DetailedDelete } from "@/Fetch/DetailedFetch/DetailedDelete";
import { useQueryClient } from "@tanstack/react-query";
import styles from "./DetailedTable.module.css";

interface DetailedMealsProps {
    detailedMealDTO: DetailedMealDTO[];
    setSelectedMealId: (value: number) => void;
    activeMealPlanId: number;
}

export default function DetailedMeals({ detailedMealDTO, setSelectedMealId, activeMealPlanId }: DetailedMealsProps) {
    const queryClient = useQueryClient();

    const refreshMeals = () => queryClient.invalidateQueries({ queryKey: ["detailedOverview"] });

    const handleDelete = async (mealId: number) => {
        await DetailedDelete("/api/DetailedMeals", mealId);
        await refreshMeals();
    };

    const handleAdd = async () => {
        await NewMealNameForm("Create a new meal", "", activeMealPlanId);
        await refreshMeals();
    };

    if (!detailedMealDTO) return <h1>No data found</h1>;

    return (
        <div className={styles.wrapper}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>MealName</th>
                        <th>Calories</th>
                        <th>Protein</th>
                        <th>Carbs</th>
                        <th>Fat</th>
                        <th>Details</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {detailedMealDTO.map((meal) => (
                        <tr key={meal.id}>
                            <td className={styles.name}>{meal.name}</td>
                            <td className={styles.number}>{meal.totalCalories}</td>
                            <td className={styles.number}>{meal.totalProtein}</td>
                            <td className={styles.number}>{meal.totalCarbs}</td>
                            <td className={styles.number}>{meal.totalFats}</td>
                            <td>
                                <Button variant="contained" onClick={() => setSelectedMealId(meal.id)}>
                                    Details
                                </Button>
                            </td>
                            <td>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    aria-label={`Delete ${meal.name}`}
                                    onClick={() => handleDelete(meal.id)}
                                >
                                    <DeleteIcon />
                                </Button>
                            </td>
                        </tr>
                    ))}
                    <tr>
                        <td>
                            <Tooltip title="Add new Meal">
                                <Button variant="contained" onClick={handleAdd}>
                                    <AddIcon fontSize="small" />
                                </Button>
                            </Tooltip>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}