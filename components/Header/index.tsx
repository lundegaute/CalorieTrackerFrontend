"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LoggedIn from "@/components/Header/LoggedInHeader";
import { useAuthStore } from "@/components/Zustand/AuthStore";
import LoadingLink from "@/components/UI/LoadingLink";
import styles from "@/components/Header/Header.module.css";

const homeLink = { href: "/", label: "Home" };
const aboutLink = { href: "/Aboutme", label: "About Me" };

const memberLinks = [
    { href: "/Checklists", label: "Checklists" },
    { href: "/Meals", label: "Meals" },
    { href: "/DetailedMealPlans", label: "Detailed Mealplans" },
    { href: "/Books", label: "My Books" },
];

const guestLinks = [
    { href: "/Auth/Login", label: "Login" },
    { href: "/Auth/Register", label: "Register" },
];

function Header() {
    const pathname = usePathname();
    const isInitialized = useAuthStore((s) => s.isInitialized);
    const user = useAuthStore((s) => s.user);

    const isLoggedIn = isInitialized && user;
    const links = isLoggedIn
        ? [homeLink, ...memberLinks, aboutLink]
        : [homeLink, aboutLink, ...guestLinks];

    return (
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>Calorie Tracker</Link>
            <nav>
                <ul className={styles.links}>
                    {links.map(({ href, label }) => (
                        <li key={href}>
                            <LoadingLink
                                href={href}
                                className={`${styles.link} ${pathname === href ? styles.active : ""}`}
                            >
                                {label}
                            </LoadingLink>
                        </li>
                    ))}
                    {isLoggedIn && <li><LoggedIn /></li>}
                </ul>
            </nav>
        </header>
    );
}

export default Header;