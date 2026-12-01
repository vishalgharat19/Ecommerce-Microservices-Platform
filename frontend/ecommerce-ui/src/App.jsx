import { useEffect, useMemo, useState } from 'react'

const API_URL = import.meta.env.VITE_PRODUCT_API_URL || 'http://localhost:5001'

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [cart, setCart] = useState({})

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then(r => {
        if (!r.ok) throw new Error(`API returned ${r.status}`)
        return r.json()
      })
      .then(setProducts)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(
    () => ['All', ...new Set(products.map(p => p.category))],
    [products]
  )

  const filtered = products.filter(p =>
    (category === 'All' || p.category === category) &&
    `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(query.toLowerCase())
  )

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0)
  const addToCart = id => setCart(old => ({ ...old, [id]: (old[id] || 0) + 1 }))

  return (
    <div className="app">
      <header className="header">
        <div className="brand"><span className="brand-mark">S</span> ShopSphere</div>
        <div className="search">
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." aria-label="Search products" />
          <button onClick={() => setQuery(query.trim())}>Search</button>
        </div>
        <div className="cart">🛒 Cart <strong>{cartCount}</strong></div>
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">DEVOPS DEMO STORE</p>
            <h1>Everyday essentials.<br />Delivered simply.</h1>
            <p>React frontend powered by a .NET microservice API.</p>
          </div>
          <div className="hero-art" aria-hidden="true">📦</div>
        </section>

        <section className="catalog">
          <div className="catalog-heading">
            <div><h2>Featured products</h2><p>Explore the catalog</p></div>
            <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter category">
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          {loading && <p className="status">Loading products...</p>}
          {error && <div className="error">Unable to load products: {error}. Check that the Product API is running.</div>}
          {!loading && !error && filtered.length === 0 && <p className="status">No products found.</p>}

          <div className="grid">
            {filtered.map(product => (
              <article className="card" key={product.id}>
                <div className="product-art">{product.emoji || '🛍️'}</div>
                <span className="category">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="card-bottom">
                  <strong>₹{Number(product.price).toLocaleString('en-IN')}</strong>
                  <button onClick={() => addToCart(product.id)}>Add to cart</button>
                </div>
                <small>{product.stock} in stock</small>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>ShopSphere Demo · React + .NET · Azure DevOps Project</footer>
    </div>
  )
}
