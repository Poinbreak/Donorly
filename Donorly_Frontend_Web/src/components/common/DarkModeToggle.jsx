import { useTheme } from '@/hooks/useTheme';
import styles from './DarkModeToggle.module.css';

const DarkModeToggle = () => {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <button
            id="dark-mode-toggle"
            onClick={toggleTheme}
            className={styles.toggle}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            <div className={`${styles.track} ${isDarkMode ? styles.trackDark : ''}`}>
                <div className={`${styles.thumb} ${isDarkMode ? styles.thumbDark : ''}`}>
                    <span className={styles.icon}>
                        {isDarkMode ? '🌙' : '☀️'}
                    </span>
                </div>
                {/* Decorative stars for dark mode */}
                <div className={`${styles.stars} ${isDarkMode ? styles.starsVisible : ''}`}>
                    <span className={styles.star} style={{ top: '4px', left: '8px', animationDelay: '0s' }}>✦</span>
                    <span className={styles.star} style={{ top: '14px', left: '14px', animationDelay: '0.3s' }}>✦</span>
                    <span className={styles.star} style={{ top: '6px', left: '20px', animationDelay: '0.6s' }}>✦</span>
                </div>
            </div>
        </button>
    );
};

export default DarkModeToggle;
