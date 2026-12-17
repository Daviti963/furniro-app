import styles from "./Header.module.css";
import Logo from "../../ui/Logo/Logo";
import Container from "../../ui/Container/Container";
import CartMenu from "@/src/features/cart/components/CartMenu/CartMenu";
import HeaderMenu from "./HeaderMenu/HeaderMenu";
import NavbarSearch from "@/src/features/search/components/NavbarSearch/NavbarSearch";
import { getProductsByCategory } from "@/src/features/products/api/getProducts";
import { repeatProducts } from "@/src/features/products/utils/repeatProducts";
import { PRODUCTS_TOTAL } from "@/src/features/products/constants/constants";
export default async function Header() {

  const products = await getProductsByCategory("furniture");
  const allProducts = repeatProducts(products, PRODUCTS_TOTAL);

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.headerContent}>
          <Logo />

          <HeaderMenu>
            <NavbarSearch products={allProducts} />
            <CartMenu />
          </HeaderMenu>
        </div>
      </Container>
    </header>
  );
}
