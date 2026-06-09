import { useId, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProductContext } from '../context/useProductContext'

export default function AddProduct() {
  const nameId = useId()
  const categoryId = useId()
  const originId = useId()
  const priceId = useId()
  const stockId = useId()
  const descriptionId = useId()

  const navigate = useNavigate()
  const { addProduct } = useProductContext()
  const [form, setForm] = useState({
    name: '',
    category: 'Coffee',
    origin: 'Columbia',
    price: '0',
    stock: '10',
    description: '',
  })
  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const product = {
      name: form.name.trim(),
      category: form.category.trim(),
      origin: form.origin.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
    }

    if (!product.name || !product.description) {
      setStatus('Please fill in the product name and description.')
      return
    }

    try {
      const createdProduct = await addProduct(product)
      setStatus(`${createdProduct.name} added successfully.`)
      navigate(`/products/${createdProduct.id}`)
    } catch (error) {
      setStatus(error.message || 'Unable to save the product.')
    }
  }

  return (
    <section className="page-stack">
      <article className="card">
        <p className="eyebrow">Product form</p>
        <h1>Add a new product</h1>
        <p className="subtle-text">Use this form to add fresh inventory and update the catalog right away.</p>
      </article>

      <article className="card form-card">
        <form className="product-form" onSubmit={handleSubmit}>
          <label htmlFor={nameId}>Product name</label>
          <input id={nameId} name="name" value={form.name} onChange={handleChange} required />

          <label htmlFor={categoryId}>Category</label>
          <input id={categoryId} name="category" value={form.category} onChange={handleChange} required />

          <label htmlFor={originId}>Origin</label>
          <input id={originId} name="origin" value={form.origin} onChange={handleChange} required />

          <label htmlFor={priceId}>Price</label>
          <input id={priceId} name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required />

          <label htmlFor={stockId}>Stock</label>
          <input id={stockId} name="stock" type="number" min="0" value={form.stock} onChange={handleChange} required />

          <label htmlFor={descriptionId}>Description</label>
          <textarea id={descriptionId} name="description" rows="4" value={form.description} onChange={handleChange} required />

          <div className="form-actions">
            <button className="primary-btn" type="submit">Save product</button>
            <button className="ghost-btn" type="button" onClick={() => navigate('/products')}>Cancel</button>
          </div>
          {status ? <p className="status-pill">{status}</p> : null}
        </form>
      </article>
    </section>
  )
}
