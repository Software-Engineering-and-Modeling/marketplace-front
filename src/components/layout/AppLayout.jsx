import { Link, Outlet } from 'react-router'
import { CartLink } from '@/features/cart/components/CartLink'
import styles from './AppLayout.module.css'

export function AppLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          Marketplace
        </Link>
        <CartLink />
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
