import styles from "./page.module.css";
import PageBanner from "@/src/components/ui/PageBanner/PageBanner";
import StoreFeatures from "@/src/components/ui/StoreFeatures/StoreFeatures";
import CartTable from "@/src/features/cart/components/CartTable/CartTable";
import Container from "@/src/components/ui/Container/Container";
import CartTableRow from "@/src/features/cart/components/CartTable/CartTableRow/CartTableRow";
import CartTotals from "@/src/features/cart/components/CartTotals/CartTotals";

export default function Cart() {
  return (
    <main className={styles.cart}>
      <PageBanner title="Cart" />
      <section className={styles.cartSection}>
        <Container>
          <div className={styles.cartLayout}>
            <div className={styles.cartItems}>
              <CartTable />
              <CartTableRow />
            </div>
            <CartTotals />
          </div>
        </Container>
      </section>
      <StoreFeatures />
    </main>
  );
}
