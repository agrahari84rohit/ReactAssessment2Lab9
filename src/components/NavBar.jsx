import { NavLink } from 'react-router-dom'

export default function NavBar() {
  return (
    <nav className="nav-shell">
      <div>
        <p className="eyebrow">Admin portal</p>
        <h2>Northstar Commerce</h2>
      </div>
      <div className="nav-links">
        <NavLink to="/">Overview</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/products/new">Add Product</NavLink>
        <NavLink to="/assistant">AI Assistant</NavLink>
      </div>
    </nav>
  )
}
