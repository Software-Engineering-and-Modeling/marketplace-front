import { QueryClientProvider } from '@tanstack/react-query'
import { CartProvider } from '@/features/cart/CartProvider'
import { queryClient } from '@/lib/queryClient'

export function AppProviders({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>{children}</CartProvider>
    </QueryClientProvider>
  )
}
