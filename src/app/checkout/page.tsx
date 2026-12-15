import styles from "./page.module.css";
import PageBanner from "@/src/components/ui/PageBanner/PageBanner";
import StoreFeatures from "@/src/components/ui/StoreFeatures/StoreFeatures";
import CheckoutForm from "@/src/features/checkout/components/CheckoutForm/CheckoutForm";
import Container from "@/src/components/ui/Container/Container";
export default function Checkout() {
  return (
    <main className={styles.checkout}>
      <PageBanner title="Checkout" />
      <Container>
        <CheckoutForm />
      </Container>
      <StoreFeatures />
    </main>
  );
}
