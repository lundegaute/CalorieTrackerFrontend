import { FeatureCard } from "@/components/UI/FeatureCard";
import { StatusDot } from "@/components/UI/StatusDot";
import styles from "./Home.module.css";

export default function Home() {
    return (
        <>
            <section className="max-w-4xl mx-auto pt-10 md:pt-20">
                <h2 className={`text-4xl md:text-5xl font-extrabold leading-tight ${styles.title}`}>
                    Track Calories with ease.
                </h2>
                <p className={`mt-6 text-lg max-w-2xl ${styles.mutedText}`}>
                    A focused web app to create meals, track calories and
                    macronutrients.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                    <a
                        href="https://github.com/lundegaute"
                        target="_blank"
                        rel="noopener"
                        className={`inline-flex items-center gap-2 rounded-md px-6 py-3 font-medium shadow-lg ${styles.button}`}
                    >
                        GitHub Profile →
                    </a>
                </div>
            </section>

            <section id="features" className="max-w-5xl mx-auto mt-24">
                <div className="flex items-center gap-4 mb-6">
                    <h3 className="text-2xl font-semibold">Planned Features</h3>
                    <div className={`flex items-center gap-3 text-xs ${styles.mutedText}`}>
                        <span className="flex items-center gap-1">
                            <StatusDot className="bg-emerald-500" /> Done
                        </span>
                        <span className="flex items-center gap-1">
                            <StatusDot className="bg-amber-400" />{' '}
                            In&nbsp;Progress
                        </span>
                        <span className="flex items-center gap-1">
                            <StatusDot className="bg-rose-500" /> Planned
                        </span>
                    </div>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    <FeatureCard
                        title="Meal Logging"
                        status="done"
                        isClickable={true}
                        description="Quickly add meals & individual foods from Matvaretabellens database."
                    />
                    <FeatureCard
                        title="Calories & macronutrients"
                        status="done"
                        isClickable={true}
                        description="Measure total calorie and macronutrient intake."
                    />
                    <FeatureCard
                        title="Visualize stats"
                        status="done"
                        isClickable={true}
                        description="Charts to easily show macronutrient distribution."
                    />
                    <FeatureCard
                        title="Vitamins & minerals"
                        status="done"
                        isClickable={true}
                        description="Charts that show the distribution of vitamins and minerals."
                    />
                    <FeatureCard
                        title="Recommended intake"
                        status="done"
                        isClickable={true}
                        description="Charts indicating how macro and micronutrient intake compares to recommended daily intake."
                    />
                    <FeatureCard
                        title="Recommendations"
                        status="planned"
                        isClickable={true}
                        description="Based on missing macro and micronutrients, get certain food recommendations."
                    />
                </div>
            </section>

            <section className="max-w-4xl mx-auto mt-24">
                <h3 className="text-2xl font-semibold mb-4">About</h3>
                <p className={`text-sm leading-relaxed ${styles.mutedText}`}>
                    Frontend built with Next.js, TypeScript, Tailwind, and
                    focused on clean UX for consistent tracking. Backend powered
                    by .NET 10 Web API, using Entity Framework Core with MySql to
                    store all user data and food data from{' '}
                    <a
                        className={`hover:underline ${styles.link}`}
                        href="https://www.matvaretabellen.no/api"
                        target="_blank"
                        rel="noopener"
                    >
                        https://www.matvaretabellen.no/api
                    </a>
                    .
                </p>
            </section>
        </>
    );
}

