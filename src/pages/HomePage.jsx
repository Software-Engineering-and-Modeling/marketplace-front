import { Button } from '@/components/ui/Button'
import { useCart } from '@/features/cart/useCart'
import { ProductCard } from '@/features/products/components/ProductCard'
import { ProductFilters } from '@/features/products/components/ProductFilters'
import { useProducts } from '@/features/products/hooks'
import { useProductFilters } from '@/features/products/useProductFilters'
import styles from './HomePage.module.css'

export function HomePage() {
  const { filters, setFilter, clearFilters } = useProductFilters()
  const { data, isPending, isError, refetch } = useProducts(filters)
  const { addItem } = useCart()

  // aceita tanto [..] quanto { items: [..] } vindo da API
  const products = Array.isArray(data) ? data : (data?.items ?? [])

  return (
    <section>
      <h1>Produtos</h1>
      <ProductFilters filters={filters} onChange={setFilter} onClear={clearFilters} />

      {isPending && <p>Carregando produtos…</p>}

      {isError && (
        <div role="alert">
          <p>Não foi possível carregar os produtos.</p>
          <Button variant="secondary" onClick={() => refetch()}>
            Tentar novamente
          </Button>
        </div>
      )}

      {!isPending && !isError && products.length === 0 && (
        <div>
          <p>Nenhum produto encontrado com esses filtros.</p>
          <Button variant="secondary" onClick={clearFilters}>
            Limpar filtros
          </Button>
        </div>
      )}

      {products.length > 0 && (
        <>
          <p className={styles.count} aria-live="polite">
            {products.length} {products.length === 1 ? 'produto' : 'produtos'}
          </p>
          <ul className={styles.grid}>
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} onAdd={addItem} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
