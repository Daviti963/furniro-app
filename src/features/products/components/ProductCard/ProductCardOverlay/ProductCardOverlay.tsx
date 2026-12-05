import styles from './ProductCardOverlay.module.css';

export default function ProductCardOverlay() {
    return (
        <div className={styles.overlay} aria-hidden="true">
            <span className={styles.addToCart}>
                Add to cart
            </span>
        </div>
    )
}
