import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useProductContext } from '../context/useProductContext'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, updateProduct } = useProductContext()

  const product = products.find((item) => String(item.id) === String(id))
  const [form, setForm] = useState(product || null)
  const [status, setStatus] = useState('')

  if (!product || !form) {
    return <p className="error-pill">Product not found.</p>
  }

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await updateProduct(product.id, {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        stock: Number(form.stock),
        category: form.category,
      })
      setStatus('Product updated successfully.')
    } catch (error) {
      setStatus(error.message || 'Unable to update the product.')
    }
  }

  return (
    <section className="page-stack">
      <article className="card">
        <p className="eyebrow">Product detail</p>
        <h1>{product.name}</h1>
        <p className="subtle-text">Adjust the product values and save the changes to the live catalog.</p>
      </article>

      <article className="card form-card">
        <form className="product-form" onSubmit={handleSubmit}>
          <label>Product name</label>
          <input name="name" value={form.name} onChange={handleChange} />

          <label>Category</label>
          <input name="category" value={form.category} onChange={handleChange} />

          <label>Origin</label>
          <input name="origin" value={form.origin} onChange={handleChange} />

          <label>Price</label>
          <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} />

          <label>Stock</label>
          <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} />

          <label>Description</label>
          <textarea name="description" rows="4" value={form.description} onChange={handleChange} />

          <div className="form-actions">
            <button className="primary-btn" type="submit">Update product</button>
            <button className="ghost-btn" type="button" onClick={() => navigate('/products')}>Back to catalog</button>
          </div>
          {status ? <p className="status-pill">{status}</p> : null}
        </form>
      </article>
    </section>
  )
}
