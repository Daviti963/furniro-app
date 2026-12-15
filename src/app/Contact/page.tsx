import styles from "./page.module.css";
import PageBanner from "@/src/components/ui/PageBanner/PageBanner";
import StoreFeatures from "@/src/components/ui/StoreFeatures/StoreFeatures";
import ContactSection from "@/src/features/contact/components/ContactSection/ContactSection";

export default function Contact() {
  return (
    <main className={styles.contact}>
      <PageBanner title="Contact" />
      <ContactSection />
      <StoreFeatures />
    </main>
  );
}
