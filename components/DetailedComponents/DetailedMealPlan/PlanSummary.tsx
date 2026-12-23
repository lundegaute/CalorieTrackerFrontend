import styles from './PlanSummary.module.css';

interface overviewSource {
    totalCalories: number;
    totalProtein: number;
    totalCarbs: number;
    totalFats: number;
}

export function DetailedPlanSummary({
    dataSource,
}: {
    dataSource: overviewSource;
}) {
    return (
        <div className={styles.totals}>
            <InfoCard
                title={'Total Calories'}
                value={dataSource.totalCalories}
            />
            <InfoCard title={'Total Protein'} value={dataSource.totalProtein} />
            <InfoCard title={'Total Carbs'} value={dataSource.totalCarbs} />
            <InfoCard title={'Total Fats'} value={dataSource.totalFats} />
        </div>
    );
}

function InfoCard({ title, value }: { title: string; value: number }) {
    return (
        <div className={styles.card}>
            <p className={styles.title}>{title}</p>
            <p className={styles.value}>{value}</p>
        </div>
    );
}
