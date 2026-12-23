import styles from './DetailedMealPlans.module.css';
import DetailedCompleteOverview from '@/components/DetailedComponents/DetailedOverview/DetailedCompleteOverview';

export default function DetailedTrackerPage() {
    return (
        <div className={styles.dashboardContainer}>
            {/* 1. TOP SECTION: THE HEADER CAP */}
            <header className={styles.headerCap}>
                <h1 className={styles.title}>Detailed Meal Plans</h1>
                <p className={styles.subtitle}>
                    Measure macro and micro nutrients for every MealPlan.
                </p>
            </header>
            <DetailedCompleteOverview />
        </div>
    );
}
