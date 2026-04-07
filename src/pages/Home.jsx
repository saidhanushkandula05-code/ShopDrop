import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <main>
      <section className="home-hero">
        <div className="home-hero__bg" />
        <div className="home-hero__content">
          <span className="home-hero__tag">New Season Arrivals</span>
          <h1 className="home-hero__title">
            Curated Style,<br /><em>Delivered</em> to You
          </h1>
          <p className="home-hero__subtitle">
            Discover handpicked products across electronics, fashion, and lifestyle — all in one place.
          </p>
          <Link to="/products" className="home-hero__cta">Shop Now →</Link>
        </div>
      </section>

      <section className="home-categories">
        <h2 className="home-categories__title">Shop by Category</h2>
        <div className="home-categories__grid">
          {[['⚡', 'Electronics'], ['👗', 'Fashion'], ['🏠', 'Home & Living'], ['🎮', 'Gaming']].map(([emoji, cat]) => (
            <Link to="/products" key={cat} className="home-category-card">
              <span className="home-category-card__emoji">{emoji}</span>
              <p className="home-category-card__name">{cat}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}