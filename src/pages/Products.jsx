import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProductContext } from '../context/useProductContext'

export default function Products() {
  const { products, loading, error } = useProductContext()
  const [query, setQuery] = useState('')
  const searchRef = useRef(null)

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLowerCase()

    if (!term) return products

    return products.filter((product) => {
      return [product.name, product.category, product.origin, product.description]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })
  }, [products, query])

  const focusSearch = () => searchRef.current?.focus()

  return (
    <section className="page-stack">
      <article className="card card-header-row">
        <div>
          <p className="eyebrow">Catalog</p>
          <h1>Manage products</h1>
          <p className="subtle-text">Search by name, category, or origin and open any product to update pricing or stock.</p>
        </div>
        <button className="ghost-btn" type="button" onClick={focusSearch}>Focus search</button>
      </article>

      <article className="card search-panel">
        <label htmlFor="product-search">Search products</label>
        <input
          id="product-search"
          ref={searchRef}
          type="search"
          placeholder="Try 'coffee', 'seasonal', or 'colombia'"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p className="muted">Showing {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'}.</p>
      </article>

      {loading ? <p className="status-pill">Loading products…</p> : null}
      {error ? <p className="error-pill">{error}</p> : null}

      <section className="product-grid">
        {filteredProducts.length === 0 ? (
          <article className="card empty-card">No products match your search yet.</article>
        ) : (
          filteredProducts.map((product) => (
            <article className="card product-card" key={product.id}>
              <div className="product-card-top">
                <span className="chip">{product.category}</span>
                <span className="chip soft">{product.stock} in stock</span>
              </div>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <p className="muted">Origin: {product.origin}</p>
              <div className="product-card-footer">
                <strong>${Number(product.price).toFixed(2)}</strong>
                <Link className="primary-btn" to={`/products/${product.id}`}>Edit product</Link>
              </div>
            </article>
          ))
        )}
      </section>
    </section>
  )
}
