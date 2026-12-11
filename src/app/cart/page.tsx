import styles from "./page.module.css";
import PageBanner from "@/src/components/ui/PageBanner/PageBanner";
import StoreFeatures from "@/src/components/ui/StoreFeatures/StoreFeatures";
import CartTable from "@/src/features/cart/components/CartTable/CartTable";
import Container from "@/src/components/ui/Container/Container";

export default function Cart() {
  return (
    <main className={styles.cart}>
      <PageBanner title="Cart" />
      <section>
        <Container>
          <div>
            <CartTable />
          </div>
        </Container>
      </section>
      <StoreFeatures />
    </main>
  );
}
