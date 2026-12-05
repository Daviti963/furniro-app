import styles from "./page.module.css";
import { Suspense } from "react";
import ProductInfo from "@/src/features/products/components/ProductId/ProductId";

export default async function ProductPage({
  params,
  searchParams,
}: PageProps<"/shop/[id]">) {

  return (
    <main className={styles.main}>
      <Suspense>
        <ProductInfo params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
