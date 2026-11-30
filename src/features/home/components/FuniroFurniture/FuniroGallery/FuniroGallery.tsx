import styles from "./FuniroGallery.module.css";
import type { SetupPhoto } from "../../../types/funiro";
import Image from "next/image";

type FuniroGalleyProps = {
  photo: SetupPhoto[];
};

export default function FuniroGallery({ photo }: FuniroGalleyProps) {
  return (
    <div className={styles.viewport}>
      <ul className={styles.gallery}>
        {photo.map((photo) => (
          <li
            key={photo.id}
            className={`${styles.photo} ${styles[photo.area]}`}
          >
            <Image
              src={photo.src}
              alt={photo.id}
              fill
              sizes="(max-width: 600px) 50vw, 32vw"
              className={styles.image}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
