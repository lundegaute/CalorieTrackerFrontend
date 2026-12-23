import { DetailedMealComponentDTO, DetailedMealDTO,  DetailedFoodDTO, ApiResponse} from "@/Types/DetailedTypes";
import DetailedFoodSearch from "@/components/DetailedComponents/DetailedSearch/DetailedFoodSearch";
import { DetailedMealComponentRequest, UpdateDetailedMealComponentRequest } from "@/Types/DetailedRequests";
import AddFoodRow from "@/components/Tables/DetailedTables/AddFoodRow";
import { DetailedDelete } from "@/Fetch/DetailedFetch/DetailedDelete";
import {Button, TextField, Tooltip} from '@mui/material';
import styles from "./DetailedMealComponent.module.css";
import tableStyles from "./DetailedTable.module.css";
import { useQueryClient } from "@tanstack/react-query";
import DeleteIcon from '@mui/icons-material/Delete';
import CreateIcon from '@mui/icons-material/Create';
import AddIcon from '@mui/icons-material/Add';
import {KeyboardEventHandler, useState} from "react";
import { fetchDetailedPost } from "@/Fetch/fetchDetailedPost";
import { fetchDetailedPut } from "@/Fetch/DetailedFetch/DetailedPut";


export default function DetailedMealComponents({detailedMealDTO}: {detailedMealDTO: DetailedMealDTO}) {
    const queryClient = useQueryClient(); // Used after adding food to a meal, to refetch the detailedOverviewDTO queryClient.refetchQueries({ queryKey: ["detailedOverview"] });
    const [foodFromSearch, setFoodFromSearch] = useState<DetailedFoodDTO[]>([]);
    if ( !detailedMealDTO) { return ( <h1>No data found</h1> ) }


    const addNewMealComponent = async (food: DetailedMealComponentRequest) => {
        const result = await fetchDetailedPost<ApiResponse<string>, DetailedMealComponentRequest>("/api/DetailedMealComponents", food)
        if (result.isSuccess)
            queryClient.invalidateQueries();
        else
            alert(result.errors[0]);
    }

    const AddFoodToMeal = ( item: DetailedFoodDTO, quantity: number) => {
        const food: DetailedMealComponentRequest = {
            detailedMealId: detailedMealDTO.id,
            quantity: quantity,
            detailedFoodId: item.id
        }
        addNewMealComponent(food);
    }

    // FIKS DETTE!!! REFETCH LISTEN ETTER AT QUANTITY ER ENDRET
    // User can choose to press enter or click outside the textbox to update quantity
    const UpdateComponentQuantity = async (component: DetailedMealComponentDTO, quantity: number) => {
        if (Number.isNaN(quantity) || quantity === component.quantity) return;
        const request: UpdateDetailedMealComponentRequest = {
            detailedMealComponentId: component.id,
            detailedMealId: detailedMealDTO.id,
            quantity: quantity
        }
        await fetchDetailedPut("/api/DetailedMealComponents", request);
        await queryClient.invalidateQueries({ queryKey: ["detailedOverview"] });
    }

    const handleKeyDownEvent = (event: any) => {
        if ( event.key == "Enter"){
            event.target.blur();
        }
    }

    return (
        <div className={styles.tableContainer}>
            <div className={detailedMealDTO.components.length > 5 ? styles.scrollContainer : ""}>
                <table className={`${styles.mainTable} ${tableStyles.table}`}>
                    <thead className={styles.tableHeader}>
                        <tr>
                            <th className="px-6 w-64">Name</th>
                            <th className="px-6 py-4 w-32">Grams</th>
                            <th className="px-6 py-4 w-32">Calories</th>
                            <th className="px-6 py-4 w-32">Protein</th>
                            <th className="px-6 py-4 w-32">Carbs</th>
                            <th className="px-6 py-4 w-32">Fat</th>
                            <th className="px-6 py-4 w-32">Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {detailedMealDTO.components.map((component: DetailedMealComponentDTO) => (
                            <tr key={component.id} >
                                <td className={tableStyles.name}>
                                    {component.detailedFood.foodName}
                                </td>
                                <td className={tableStyles.number}>
                                    <div className="flex items-center justify-center gap-1">
                                        <TextField 
                                            variant="standard"
                                            className={tableStyles.gramsInput}
                                            type="number" 
                                            defaultValue={component.quantity}
                                            size="small"
                                            onKeyDown={(e) => handleKeyDownEvent(e)}
                                            onBlur={(e) => UpdateComponentQuantity(component, parseFloat(e.currentTarget.value))}
                                        />
                                        <CreateIcon  fontSize="inherit" />
                                    </div>
                                </td>
                                <td className={tableStyles.number}>
                                    {component.totalCalories}
                                </td>
                                <td className={tableStyles.number}>
                                    {component.totalProtein}
                                </td>
                                <td className={tableStyles.number}>
                                    {component.totalCarbs}
                                </td>
                                <td className={tableStyles.number}>
                                    {component.totalFats}
                                </td>
                                <td className={tableStyles.number}>
                                    <Button 
                                        variant="outlined" 
                                        color="error" 
                                        onClick={() => DetailedDelete("/api/DetailedMealComponents", component.id)
                                            .then(() => queryClient.invalidateQueries({queryKey:["detailedOverview"]}))
                                        }>
                                        <DeleteIcon />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className={tableStyles.searchBar}>
                <div className="w-64"> {/* Wraps search box safely outside the column matrix limits */}
                    <DetailedFoodSearch setFoodFromSearch={setFoodFromSearch}/>
                </div>
            </div>
                { foodFromSearch.length > 0 && (
                    <div className={foodFromSearch.length > 5 ? styles.scrollContainer : ""}>
                        <table className={`${styles.mainTable} ${tableStyles.table}`}>
                            <thead className={styles.tableHeader}>
                                <tr>
                                    <th className="px-6 w-64">Name</th>
                                    <th className="px-6 py-4 w-32">Grams</th>
                                    <th className="px-6 py-4 w-32">Calories</th>
                                    <th className="px-6 py-4 w-32">Protein</th>
                                    <th className="px-6 py-4 w-32">Carbs</th>
                                    <th className="px-6 py-4 w-32">Fat</th>
                                    <th className="px-6 py-4 w-32">Add Food</th>
                                </tr>
                            </ thead>
                            <tbody>
                                { foodFromSearch.map((food: DetailedFoodDTO) => (
                                    <AddFoodRow 
                                        key={food.id}
                                        food={food}
                                        AddFoodToMeal={AddFoodToMeal}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>    
                )}
        </div>
    )
}