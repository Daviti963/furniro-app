'use client'
import styles from './Header.module.css';
import Logo from '../../ui/Logo/Logo';
import Container from '../../ui/Container/Container';
import Navbar from '../Navbar/Navbar';

import SearchIcon from '../../ui/Icons/SearchIcon';
import CartMenu from '@/src/features/cart/components/CartMenu/CartMenu';
import { useState } from 'react';

export default function Header() {

    const [isOpen, setIsOpen] = useState<boolean>(false);

    const onHandleClick = (): void => {
        setIsOpen(prev => !prev);
    }

    const onCloseMenu = (): void => {
        setIsOpen(false);
    }
    return (
        <header className={`${styles.header} ${isOpen ? styles.active : ''}`}>
            <Container>
                <div className={styles.headerContent}>
                    <Logo />

                    <div className={`${styles.menuWrapper} ${isOpen ? styles.active : ''}`}>
                        <Navbar className={styles.navBar} onClose={onCloseMenu}/>

                        <div className={styles.iconWrapper}>
                            <SearchIcon className={styles.icon} />
                            <CartMenu />
                        </div>
                    </div>

                    {/* Burger menu */}
                    <button className={`${styles.burger} ${isOpen ? styles.active : ''}`} onClick={onHandleClick}>
                        <span className={styles.bar}></span>
                        <span className={styles.bar}></span>
                        <span className={styles.bar}></span>
                    </button>
                </div>
            </Container>
        </header>
    )
}