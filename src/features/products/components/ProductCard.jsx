import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import styles from './ProductCard.module.css'

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

// onAdd é opcional: sem ele o card só exibe o produto (ex.: nos testes)
export function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false)

  function handleAdd() {
    onAdd(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className={styles.card}>
      {product.category && <span className={styles.category}>{product.category}</span>}
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.price}>{currency.format(product.price)}</p>
      {onAdd && (
        <div className={styles.footer}>
          <Button onClick={handleAdd}>{added ? 'Adicionado ✓' : 'Adicionar ao carrinho'}</Button>
        </div>
      )}
    </article>
  )
}
