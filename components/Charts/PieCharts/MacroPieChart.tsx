import { Label, Legend, Series } from 'devextreme-react/chart';
import PieChart, { Connector, type PieChartTypes } from 'devextreme-react/pie-chart';
import { useAppTheme } from '@/components/Theme/themeProvider';
import { CalorieDistributionCalculations } from '@/Types/DetailedTypes';

interface MacroPieChartProps {
    overviewDTO: {
        totalProtein: number;
        totalCarbs: number;
        totalFats: number;
    };
    macroDistribution: string;
}

export default function MacroPieChart({ overviewDTO, macroDistribution }: MacroPieChartProps) {
    const isDark = useAppTheme().theme.mode === 'dark';
    const isGrams = macroDistribution === CalorieDistributionCalculations[0];

    // Protein and carbs have 4 kcal per gram, fat has 9
    const macros = [
        { name: 'Protein', amount: overviewDTO.totalProtein * (isGrams ? 1 : 4) },
        { name: 'Carbs', amount: overviewDTO.totalCarbs * (isGrams ? 1 : 4) },
        { name: 'Fats', amount: overviewDTO.totalFats * (isGrams ? 1 : 9) },
    ];
    const total = macros.reduce((sum, macro) => sum + macro.amount, 0);

    const chartData = macros.map(({ name, amount }) => ({
        name,
        percent: total === 0 ? 0 : Math.round((amount / total) * 100),
    }));

    return (
        <PieChart
            id="MacroPieChart"
            dataSource={chartData}
            animation={{ enabled: true, duration: 600 }}
            palette="Material"
            theme={isDark ? 'generic.dark' : 'generic.light'}
            type="doughnut"
            innerRadius={0.5}
        >
            <Series valueField="percent" argumentField="name">
                <Label
                    visible={true}
                    backgroundColor="transparent"
                    font={{ color: isDark ? '#ffffff' : '#171717' }}
                    customizeText={(pointInfo: PieChartTypes.PointInfo) => `${pointInfo.argument}\n${pointInfo.value}%`}
                >
                    <Connector visible={true} width={1} color="#475569" />
                </Label>
            </Series>
            <Legend
                verticalAlignment="bottom"
                horizontalAlignment="center"
                columnCount={3}
                itemTextPosition="right"
                font={{ color: isDark ? '#94a3b8' : '#525252', size: 12 }}
            />
        </PieChart>
    );
}