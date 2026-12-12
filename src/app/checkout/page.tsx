import styles from "./page.module.css";
import PageBanner from "@/src/components/ui/PageBanner/PageBanner";
import StoreFeatures from "@/src/components/ui/StoreFeatures/StoreFeatures";
export default function Checkout() {
  return (
    <main className={styles.checkout}>
      <PageBanner title="Checkout" />
      <StoreFeatures />
    </main>
  );
}
