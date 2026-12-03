export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api',
  // true = usa produtos de exemplo (src/features/products/mock.js) em vez da API
  useMock: (import.meta.env.VITE_USE_MOCK ?? 'true') === 'true',
}
