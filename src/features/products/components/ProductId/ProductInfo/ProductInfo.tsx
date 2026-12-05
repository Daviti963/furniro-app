import styles from "./ProductInfo.module.css";
import type { Product } from "../../../types/product";
import { formatPrice } from "@/src/utils/formatPrice";
import ProductOptions from "../ProductOptions/ProductOptions";

type ProductInfoProps = {
  product: Product;
};
export default function ProductInfo({ product }: ProductInfoProps) {
  return (
    <div className={styles.productInfo}>
      <div>
        <h3>{product.title}</h3>
        <span>{formatPrice(product.price)}</span>
        <span>{product.rating}</span>
        <p>{product.description}</p>
      </div>
      <ProductOptions />
    </div>
  );
}
