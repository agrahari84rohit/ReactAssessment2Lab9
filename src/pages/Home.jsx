import { Link } from 'react-router-dom'
import { useProductContext } from '../context/useProductContext'

export default function Home() {
  const { storeInfo, products } = useProductContext()
  const store = storeInfo[0] || { name: 'Northstar Commerce', description: 'A sleek admin portal for your store.' }

  return (
    <section className="page-grid">
      <article className="card card-hero">
        <p className="eyebrow">Welcome back</p>
        <h1>{store.name}</h1>
        <p className="lede">{store.description}</p>
        <p className="muted">Phone: {store.phone_number || '555-0100'}</p>
        <div className="quick-actions">
          <Link className="primary-btn" to="/products">Browse products</Link>
          <Link className="ghost-btn" to="/products/new">Add a new item</Link>
        </div>
      </article>

      <article className="card stats-grid">
        <div>
          <p className="stat-label">Live products</p>
          <strong>{products.length}</strong>
        </div>
        <div>
          <p className="stat-label">In stock</p>
          <strong>{products.filter((product) => product.stock > 0).length}</strong>
        </div>
        <div>
          <p className="stat-label">Low stock</p>
          <strong>{products.filter((product) => product.stock < 10).length}</strong>
        </div>
      </article>

      <article className="card">
        <h2>What this portal covers</h2>
        <ul className="feature-list">
          <li>Search and filter the catalog in real time</li>
          <li>Publish new products from the admin form</li>
          <li>Open product detail pages to adjust price, stock, or category</li>
          <li>Use the AI assistant to get quick recommendations</li>
        </ul>
      </article>

      <article className="card">
        <h2>Recent collections</h2>
        <div className="chip-row">
          {products.slice(0, 4).map((product) => (
            <span className="chip" key={product.id}>{product.category}</span>
          ))}
        </div>
      </article>
    </section>
  )
}
