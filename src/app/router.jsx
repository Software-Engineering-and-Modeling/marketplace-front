import { createBrowserRouter } from 'react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { CartPage } from '@/pages/CartPage'
import Checkout from '@/pages/Checkout'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'carrinho', element: <CartPage /> },
      { path: 'checkout', element: <Checkout /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
