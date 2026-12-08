import styles from "./ProductId.module.css";
import { notFound } from "next/navigation";
import { getProductById } from "@/src/features/products/api/getProductById";
import type { BreadcrumbItem } from "@/src/type/breadcrumb";
import Breadcrumb from "@/src/components/ui/Breadcrumb/Breadcrumb";
import Container from "@/src/components/ui/Container/Container";
import ProductGallery from "./ProductGallery/ProductGallery";
import ProductInfo from "./ProductInfo/ProductInfo";
import ProductSection from "../ProductSection/ProductSection";
import { parseLimit } from "../../utils/parseLimit";
import ProductTabs from "./ProductTabs/ProductTabs";
const RELATED_PRODUCTS_LIMIT = 4;

type ProductInfoProps = Pick<
  PageProps<"/shop/[id]">,
  "searchParams" | "params"
>;

export default async function ProductId({
  params,
  searchParams,
}: ProductInfoProps) {
  const { id } = await params;
  const productId = Number(id);
  const { limit } = await searchParams;
  const currentLimit = parseLimit(limit, RELATED_PRODUCTS_LIMIT);
  const product = await getProductById(productId);

  if (!product) notFound();

  const items: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: product.title },
  ];

  return (
    <div className={styles.wrapper}>
      <Breadcrumb items={items} className={styles.breadCrumb} />
      <Container>
        <div className={styles.productInfo}>
          <ProductGallery images={product.images} title={product.title} />
          <ProductInfo product={product} />
        </div>
      </Container>
      <ProductTabs product={product}/>
      <ProductSection
        className={styles.productSection}
        title="Related Products"
        limit={currentLimit}
        basePath={`/shop/${id}`}
        loadMoreCount={RELATED_PRODUCTS_LIMIT}
        excludeId={product.id}
      />
    </div>
  );
}
