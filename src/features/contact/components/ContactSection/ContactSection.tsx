import styles from "./ContactSection.module.css";
import Container from "@/src/components/ui/Container/Container";
import ContactInfo from "../ContactInfo/ContactInfo";
import ContactForm from "../ContactForm/ContactForm";

export default function ContactSection() {
  return (
    <section className={styles.contactSection}>
      <Container>
        <div className={styles.header}>
          <h2 className={styles.title}>Get In Touch With Us</h2>
          <p className={styles.subtitle}>
            For More Information About Our Product & Services. Please Feel Free
            To Drop Us An Email. Our Staff Always Be There To Help You Out. Do
            Not Hesitate!
          </p>
        </div>

        <div className={styles.content}>
          <ContactInfo />
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
