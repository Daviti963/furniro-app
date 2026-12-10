"use client";
import styles from "./ProductTabs.module.css";
import { PRODUCT_TABS } from "../../../constants/constants";
import Container from "@/src/components/ui/Container/Container";
import { useState } from "react";
import type { Product, ProductTab } from "../../../types/product";
import Rating from "@/src/components/ui/Rating/Rating";
import Image from "next/image";

type ProductTabsProps = {
  product: Product;
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export default function ProductTabs({ product }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<ProductTab>(PRODUCT_TABS[0].id);
  return (
    <section className={styles.productTabs}>
      <Container>
        <div className={styles.wrapper}>

          <div
            className={styles.buttons}
            role="tablist"
            aria-label="Product information"
          >
            {PRODUCT_TABS.map((tab) => {
              const isActive = tab.id === activeTab;

              const label =
                tab.id === "reviews"
                  ? `${tab.label} [${product.reviews.length}]`
                  : tab.label;

              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  className={`${styles.button} ${isActive ? styles.active : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div
            className={styles.buttonsContent}
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
          >
            {activeTab === "description" && <p>{product.description}</p>}

            {activeTab === "additional" && (
              <dl className={styles.additional}>
                <dt>Weight</dt>
                <dd>{product.weight} kg</dd>

                <dt>Dimensions</dt>
                <dd>
                  {product.dimensions.width} × {product.dimensions.height} ×{" "}
                  {product.dimensions.depth} cm
                </dd>

                <dt>Warranty</dt>
                <dd>{product.warrantyInformation}</dd>

                <dt>Shipping</dt>
                <dd>{product.shippingInformation}</dd>
              </dl>
            )}

            {activeTab === "reviews" &&
              (product.reviews.length === 0 ? (
                <p>No reviews yet.</p>
              ) : (
                <ul className={styles.reviews}>
                  {product.reviews.map((review) => (
                    <li key={`${review.reviewerEmail}-${review.date}`}>
                      <Rating value={review.rating} />
                      <p>{review.comment}</p>
                      <p>
                        {review.reviewerName} ·{" "}
                        <time dateTime={review.date}>
                          {dateFormatter.format(new Date(review.date))}
                        </time>
                      </p>
                    </li>
                  ))}
                </ul>
              ))}
          </div>
        </div>
        <div className={styles.images}>
            {product.images.map(image => (
                <Image key={image} src={image} width={603} height={348} alt=""/>
            ))}
        </div>
      </Container>
    </section>
  );
}
