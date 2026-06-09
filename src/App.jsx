import { Routes, Route } from 'react-router-dom'
import './App.css'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Products from './pages/Products'
import AddProduct from './pages/AddProduct'
import ProductDetail from './pages/ProductDetail'
import AssistantPage from './pages/AssistantPage'
import { ProductProvider } from './context/ProductProvider'

export default function App() {
  return (
    <ProductProvider>
      <div className="app-shell">
        <NavBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/new" element={<AddProduct />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </div>
    </ProductProvider>
  )
}
