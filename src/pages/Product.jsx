import ProductCard from '../components/ProductCard'
import './Product.css'

const PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', price: 79.99, category: 'Electronics', emoji: '🎧', desc: 'Premium sound with 30hr battery.' },
  { id: 2, name: 'Leather Sneakers', price: 124.99, category: 'Fashion', emoji: '👟', desc: 'Minimalist design, maximum comfort.' },
  { id: 3, name: 'Mechanical Keyboard', price: 149.99, category: 'Electronics', emoji: '⌨️', desc: 'Tactile switches, RGB backlit.' },
  { id: 4, name: 'Canvas Tote Bag', price: 34.99, category: 'Fashion', emoji: '👜', desc: 'Everyday carry, sustainably made.' },
  { id: 5, name: 'Smart Watch', price: 199.99, category: 'Electronics', emoji: '⌚', desc: 'Track fitness, notifications & more.' },
  { id: 6, name: 'Desk Lamp', price: 49.99, category: 'Home & Living', emoji: '💡', desc: 'Warm LED, adjustable arm.' },
  { id: 7, name: 'Gaming Mouse', price: 59.99, category: 'Gaming', emoji: '🖱️', desc: '16000 DPI, 7 programmable buttons.' },
  { id: 8, name: 'Linen Pillow Set', price: 44.99, category: 'Home & Living', emoji: '🛏️', desc: 'Stone-washed linen, set of 2.' },
]

export default function Products() {
  return (
    <main className="products-page">
      <h1 className="products-page__title">All Products</h1>
      <p className="products-page__count">{PRODUCTS.length} items</p>
      <div className="products-page__grid">
        {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </main>
  )
}