"use client";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/components/Zustand/AuthStore";
import styles from "@/components/Header/Header.module.css";

function LoggedIn() {
    const logout = useAuthStore((s) => s.logout);
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push("/Auth/Login");
    };

    return (
        <button type="button" className={styles.link} onClick={handleLogout}>
            Logout
        </button>
    );
}

export default LoggedIn;