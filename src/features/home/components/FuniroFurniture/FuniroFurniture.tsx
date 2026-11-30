import styles from "./FuniroFurniture.module.css";
import { SETUP_PHOTOS } from "../../constants/funiro";
import FuniroGallery from "./FuniroGallery/FuniroGallery";

export default function FuniroFurniture() {
  return (
    <section className={styles.funiro}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>Share your setup with</p>
        <h2 className={styles.title}>#FuniroFurniture</h2>
      </div>
      <FuniroGallery photo={SETUP_PHOTOS} />
    </section>
  );
}
