import { useProducts } from '../hooks/useProducts'
import { ProductContext } from './ProductContext'

export function ProductProvider({ children }) {
  const productsState = useProducts()

  return <ProductContext.Provider value={productsState}>{children}</ProductContext.Provider>
}
