import { useEffect, useMemo, useState } from 'react'
import './App.css'

type Product = {
  id: number
  name: string
  category: 'Bags' | 'Clothing' | 'Accessories'
  price: number
  image: string
  label: string
}

const products: Product[] = [
  { id: 1, name: 'Everyday Tote', category: 'Bags', price: 38, label: 'BESTSELLER', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85' },
  { id: 2, name: 'Linen Shirt', category: 'Clothing', price: 64, label: 'NEW', image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'Weekend Bag', category: 'Bags', price: 52, label: 'POPULAR', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'Soft Knit Sweater', category: 'Clothing', price: 78, label: 'NEW', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85' },
  { id: 5, name: 'Everyday Crossbody', category: 'Accessories', price: 46, label: 'MADE TO LAST', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'Classic Sunglasses', category: 'Accessories', price: 32, label: 'LIMITED', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85' },
]

type CartLine = { product: Product; quantity: number }
const money = (amount: number) => `$${amount.toFixed(2)}`

function App() {
  const [cart, setCart] = useState<CartLine[]>(() => {
    try {
      const saved = localStorage.getItem('mounika-shop-cart')
      return saved ? (JSON.parse(saved) as CartLine[]) : []
    } catch {
      return []
    }
  })
  const [cartOpen, setCartOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    localStorage.setItem('mounika-shop-cart', JSON.stringify(cart))
  }, [cart])

  const visibleProducts = useMemo(() => products.filter((product) =>
    (category === 'All' || product.category === category) &&
    product.name.toLowerCase().includes(query.toLowerCase())), [category, query])

  const count = cart.reduce((sum, line) => sum + line.quantity, 0)
  const total = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0)

  function addToCart(product: Product) {
    setCart((current) => {
      const found = current.find((line) => line.product.id === product.id)
      return found
        ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { product, quantity: 1 }]
    })
    setNotice(`${product.name} added to your bag`)
    window.setTimeout(() => setNotice(''), 2200)
  }

  function changeQuantity(id: number, amount: number) {
    setCart((current) => current
      .map((line) => line.product.id === id ? { ...line, quantity: line.quantity + amount } : line)
      .filter((line) => line.quantity > 0))
  }

  function checkout() {
    setNotice('Thanks! Checkout is a demo and no payment was taken.')
    setCart([])
    window.setTimeout(() => setNotice(''), 3500)
  }

  return (
    <>
      <div className="announcement">Complimentary shipping on orders over $75 <span>✦</span></div>
      <main className="site-shell">
        <header className="site-header">
          <a className="brand" href="#top" aria-label="Mounika home">MOUNIKA<span>.</span></a>
          <nav aria-label="Main navigation"><a href="#shop">Shop</a><a href="#about">Our story</a></nav>
          <button className="cart-button" onClick={() => setCartOpen(true)} type="button" aria-label={`Open shopping bag, ${count} items`}>Bag <span>({count})</span></button>
        </header>

        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">THE EVERYDAY EDIT · 2026</p>
            <h1>Made for the<br /><em>moments</em> in between.</h1>
            <p className="intro">Thoughtful pieces, beautiful materials, and the little details that make every day feel special.</p>
            <a className="shop-button" href="#shop">Discover the collection <span aria-hidden="true">↗</span></a>
            <p className="hero-note">Designed with care. Made to be lived in.</p>
          </div>
          <div className="hero-image" role="img" aria-label="New season fashion and accessories">
            <span className="hero-image-caption">A softer kind of everyday</span>
          </div>
          <div className="hero-index">01 / 03</div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div><p className="eyebrow">CURATED FOR YOU</p><h2>Pieces to keep close.</h2></div>
            <p className="section-intro">Considered essentials for wherever the day takes you.</p>
          </div>
          <div className="shop-tools">
            <div className="filters" aria-label="Filter products">
              {['All', 'Bags', 'Clothing', 'Accessories'].map((item) => <button key={item} className={category === item ? 'filter active' : 'filter'} onClick={() => setCategory(item)} type="button">{item}</button>)}
            </div>
            <label className="search-box"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a piece" aria-label="Search products" /></label>
          </div>

          {visibleProducts.length ? <div className="product-grid">
            {visibleProducts.map((product) => <article className="product-card" key={product.id}>
              <div className="product-photo"><img src={product.image} alt={product.name} loading="lazy" /><span className="product-label">{product.label}</span><button className="quick-add" onClick={() => addToCart(product)} type="button" aria-label={`Add ${product.name} to bag`}>+</button></div>
              <div className="product-info"><div><p className="product-category">{product.category}</p><h3>{product.name}</h3></div><p className="product-price">{money(product.price)}</p></div>
              <button className="add-button" type="button" onClick={() => addToCart(product)}>Add to bag <span aria-hidden="true">＋</span></button>
            </article>)}
          </div> : <p className="no-results">No pieces match that search. Try another name or category.</p>}
        </section>

        <section className="story" id="about">
          <div className="story-image" role="img" aria-label="Natural materials and thoughtful craft" />
          <div className="story-copy"><p className="eyebrow">A NOTE FROM US</p><h2>Good things,<br /><em>made thoughtfully.</em></h2><p>We believe the pieces we reach for every day should feel considered, comfortable, and made to last. Our small collection brings together easy shapes and quiet details for a life well lived.</p><a href="#shop" className="text-link">Get to know the collection <span>→</span></a></div>
        </section>

        <section className="newsletter"><p className="eyebrow">A LITTLE NOTE, NOW AND THEN</p><h2>Stay in the loop.</h2><p>New pieces, thoughtful stories, and a small welcome treat.</p><form onSubmit={(event) => { event.preventDefault(); setNotice('Thanks for joining our list!'); window.setTimeout(() => setNotice(''), 2500) }}><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" placeholder="Your email address" required /><button type="submit">Sign me up <span>→</span></button></form></section>

        <footer className="footer"><a className="brand" href="#top">MOUNIKA<span>.</span></a><p>Thoughtful pieces for everyday living.</p><div><a href="#shop">Shop</a><a href="#about">Our story</a></div><small>© 2026 Mounika. Demo storefront.</small></footer>
      </main>

      {cartOpen && <div className="cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}>
        <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
          <div className="drawer-heading"><div><p className="eyebrow">YOUR SELECTION</p><h2 id="cart-title">Your bag <span>({count})</span></h2></div><button className="drawer-close" onClick={() => setCartOpen(false)} aria-label="Close bag" type="button">×</button></div>
          {cart.length === 0 ? <div className="empty-cart"><span>✳</span><p>Your bag is waiting for something lovely.</p><button className="shop-button" onClick={() => setCartOpen(false)} type="button">Explore the collection</button></div> : <>
            <ul className="cart-list">{cart.map((line) => <li className="cart-line" key={line.product.id}><img src={line.product.image} alt="" /><div className="cart-line-info"><strong>{line.product.name}</strong><span>{money(line.product.price)}</span><div className="quantity"><button onClick={() => changeQuantity(line.product.id, -1)} aria-label={`Decrease ${line.product.name} quantity`} type="button">−</button><span>{line.quantity}</span><button onClick={() => changeQuantity(line.product.id, 1)} aria-label={`Increase ${line.product.name} quantity`} type="button">+</button></div></div><button className="remove-button" onClick={() => setCart((current) => current.filter((item) => item.product.id !== line.product.id))} type="button">Remove</button></li>)}</ul>
            <div className="cart-summary"><div><span>Subtotal</span><strong>{money(total)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="checkout-button" type="button" onClick={checkout}>Continue to checkout <span>→</span></button><button className="continue-button" type="button" onClick={() => setCartOpen(false)}>Continue shopping</button></div>
          </>}
        </aside>
      </div>}
      {notice && <div className="toast" role="status">{notice}</div>}
    </>
  )
}

export default App
