"use client";
import styles from "./HeaderMenu.module.css";
import { useState, type ReactNode } from "react";
import Navbar from "../../Navbar/Navbar";

type HeaderMenuProps = {
  children: ReactNode;
};

export default function HeaderMenu({ children }: HeaderMenuProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const onHandleClick = (): void => {
    setIsOpen((prev) => !prev);
  };

  const onCloseMenu = (): void => {
    setIsOpen(false);
  };

  return (
    <>
      <div className={`${styles.menuWrapper} ${isOpen ? styles.active : ""}`}>
        <Navbar className={styles.navBar} onClose={onCloseMenu} />
      </div>

      <div className={styles.iconWrapper}>{children}</div>

      {/* Burger menu */}
      <button
        type="button"
        className={`${styles.burger} ${isOpen ? styles.active : ""}`}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        onClick={onHandleClick}
      >
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
      </button>
    </>
  );
}
