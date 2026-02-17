import styles from './Button.module.css';

const Button = ({
    children,
    onClick,
    type = 'button',
    variant = 'primary',
    disabled = false,
    fullWidth = false
}) => {
    const className = `${styles.button} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''}`;

    return (
        <button
            type={type}
            className={className}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
};

export default Button;
