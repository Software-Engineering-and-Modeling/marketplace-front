const PRODUCTS = [
  { id: 1, name: 'Camiseta básica de algodão', price: 49.9, category: 'Moda', description: 'Camiseta confortável para o dia a dia.', image: '/products/1.svg' },
  { id: 2, name: 'Tênis de corrida Veloz', price: 289.9, category: 'Esportes', description: 'Tênis leve para corrida e caminhada.', image: '/products/2.svg' },
  { id: 3, name: 'Fone de ouvido Bluetooth', price: 159, category: 'Eletrônicos', description: 'Fone sem fio para ouvir músicas.', image: '/products/3.svg' },
  { id: 4, name: 'Jarra de vidro 1,5 L', price: 39.9, category: 'Casa', description: 'Jarra transparente para servir bebidas.', image: '/products/4.svg' },
  { id: 5, name: 'Jaqueta corta-vento', price: 219.9, category: 'Moda', description: 'Jaqueta leve para proteger do vento.', image: '/products/5.svg' },
  { id: 6, name: 'Smartwatch Fit', price: 399, category: 'Eletrônicos', description: 'Relógio inteligente para acompanhar atividades.', image: '/products/6.svg' },
  { id: 7, name: 'Kit 4 canecas de cerâmica', price: 89.9, category: 'Casa', description: 'Conjunto de quatro canecas para bebidas quentes.', image: '/products/7.svg' },
  { id: 8, name: 'Bola de futsal oficial', price: 79.9, category: 'Esportes', description: 'Bola para partidas em quadra.', image: '/products/8.svg' },
  { id: 9, name: 'Carregador portátil 10.000 mAh', price: 99.9, category: 'Eletrônicos', description: 'Bateria externa para carregar dispositivos.', image: '/products/9.svg' },
  { id: 10, name: 'Bermuda de treino', price: 59.9, category: 'Esportes', description: 'Bermuda confortável para atividades físicas.', image: '/products/10.svg' },
  { id: 11, name: 'Luminária de mesa LED', price: 74.9, category: 'Casa', description: 'Luz de mesa para estudo e trabalho.', image: '/products/11.svg' },
  { id: 12, name: 'Calça jeans slim', price: 129.9, category: 'Moda', description: 'Calça de corte ajustado para uso casual.', image: '/products/12.svg' },
]

const normalize = (text) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

const SORTERS = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name, 'pt-BR'),
}

// Mesma lógica que o back-end deve aplicar quando receber estes parâmetros
export function filterProducts(list, { q, category, minPrice, maxPrice, sort } = {}) {
  const terms = normalize(q ?? '').trim().split(/\s+/).filter(Boolean)
  const min = minPrice != null && minPrice !== '' ? Number(minPrice) : null
  const max = maxPrice != null && maxPrice !== '' ? Number(maxPrice) : null

  const result = list.filter((product) => {
    const searchable = normalize(`${product.name} ${product.description ?? ''} ${product.category ?? ''}`)
    if (!terms.every((term) => searchable.includes(term))) return false
    if (category && product.category !== category) return false
    if (min !== null && product.price < min) return false
    if (max !== null && product.price > max) return false
    return true
  })

  return SORTERS[sort] ? [...result].sort(SORTERS[sort]) : result
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const mockProductsApi = {
  list: async (params = {}) => {
    await delay(250)
    return filterProducts(PRODUCTS, params)
  },
  getById: async (id) => {
    await delay(150)
    return PRODUCTS.find((product) => String(product.id) === String(id)) ?? null
  },
}
