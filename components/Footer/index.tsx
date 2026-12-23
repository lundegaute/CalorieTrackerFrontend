import styles from "./Footer.module.css";

function Footer() {
    return (
        <footer className={styles.footer}>
            <p>&copy; {new Date().getFullYear()} Calorie Tracker</p>
            <div className={styles.links}>
                <a href="https://github.com/lundegaute" target="_blank" rel="noopener">GitHub</a>
                <a href="/cv.pdf">CV</a>
                <a href="/recommendation.pdf">Recommendation</a>
            </div>
        </footer>
    );
}

export default Footer;