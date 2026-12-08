import { Button } from '@saurabhdhakne-extentia/ui';
import { brand } from '@/brand.config';
import { ThemeToggle } from '@/components/ThemeToggle/ThemeToggle';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.brand}>{brand.siteName}</span>
        <ThemeToggle />
      </header>

      <section className={styles.hero}>
        <h1 className={styles.title}>Shop the {brand.siteName} collection</h1>
        <p className={styles.lead}>
          Every colour, size and font on this page comes from the MDS design system tokens for the {brand.name} brand.
        </p>
        <div className={styles.actions}>
          <Button variant="primary">Shop now</Button>
          <Button variant="secondary">View lookbook</Button>
          <Button variant="ghost">Learn more</Button>
          <Button variant="primary" disabled>
            Sold out
          </Button>
        </div>
      </section>
    </main>
  );
}
