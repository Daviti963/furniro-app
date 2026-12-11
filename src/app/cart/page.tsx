import styles from './page.module.css';
import PageBanner from '@/src/components/ui/PageBanner/PageBanner';
import StoreFeatures from '@/src/components/ui/StoreFeatures/StoreFeatures';

export default function Cart() {
    return (
        <main className={styles.cart}>
            <PageBanner title="Cart"/>
            <StoreFeatures />
        </main>
    )
}