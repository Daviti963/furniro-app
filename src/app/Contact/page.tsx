import styles from './page.module.css';
import PageBanner from '@/src/components/ui/PageBanner/PageBanner';
import StoreFeatures from '@/src/components/ui/StoreFeatures/StoreFeatures';
export default function Contact() {
    return (
        <main>
            <PageBanner title='Contact' />
            <StoreFeatures />
        </main>
    )
}