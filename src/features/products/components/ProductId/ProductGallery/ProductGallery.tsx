"use client";
import styles from "./ProductGallery.module.css";
import Image from "next/image";
import { useState } from "react";

type ProductGalleryProps = {
  images: string[];
  title: string;
};
export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (images.length === 0) return null;
  return (
    <div className={styles.wrapper}>
      <div className={styles.buttons}>
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            aria-label={`Show image ${index + 1}`}
            onClick={() => setActiveIndex(index)}
          >
            <Image src={image} alt="" width={76} height={80} />
          </button>
        ))}
      </div>
      <Image src={images[activeIndex]} alt={title} width={423} height={500} />
    </div>
  );
}
