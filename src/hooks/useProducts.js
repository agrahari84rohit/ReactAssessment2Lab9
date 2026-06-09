import { useCallback, useEffect, useState } from 'react'

const API_URL = 'http://localhost:4000'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [storeInfo, setStoreInfo] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const [productsResponse, storeResponse] = await Promise.all([
        fetch(`${API_URL}/products`),
        fetch(`${API_URL}/store_info`),
      ])

      if (!productsResponse.ok || !storeResponse.ok) {
        throw new Error('Unable to load the dashboard data.')
      }

      const [productsData, storeData] = await Promise.all([
        productsResponse.json(),
        storeResponse.json(),
      ])

      setProducts(productsData)
      setStoreInfo(storeData)
    } catch (fetchError) {
      console.error(fetchError)
      setError('Unable to connect to the local dashboard data. Start the JSON server first.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      if (!isMounted) return
      await fetchData()
    }

    void load()

    return () => {
      isMounted = false
    }
  }, [fetchData])

  const addProduct = async (newProduct) => {
    const response = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    })

    if (!response.ok) {
      throw new Error('Unable to add the product.')
    }

    const savedProduct = await response.json()
    setProducts((currentProducts) => [savedProduct, ...currentProducts])
    return savedProduct
  }

  const updateProduct = async (id, updates) => {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    })

    if (!response.ok) {
      throw new Error('Unable to update the product.')
    }

    const updatedProduct = await response.json()
    setProducts((currentProducts) =>
      currentProducts.map((product) => (product.id === id ? updatedProduct : product))
    )

    return updatedProduct
  }

  return {
    products,
    storeInfo,
    loading,
    error,
    addProduct,
    updateProduct,
    refreshProducts: fetchData,
  }
}
