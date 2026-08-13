import { useState } from 'react'
import { categories, menuItems } from '../data/menu'

export default function Menu() {
  const [active, setActive] = useState('All')
  const [expanded, setExpanded] = useState(() => new Set())
  const toggleExpanded = (name) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      next.has(name) ? next.delete(name) : next.add(name)
      return next
    })
  const items =
    active === 'All'
      ? menuItems
      : menuItems.filter((i) => i.category === active)

  return (
    <section className="menu section" id="menu">
      <span className="section-eyebrow reveal">Fresh &amp; Handcrafted</span>
      <h2 className="section-title reveal">Our Menu</h2>
      <p className="section-sub reveal">
        From bubble tea to burgers — everything made fresh to order. Drinks
        customizable: sweetness, ice level, and toppings.
      </p>
      <div className="tabs reveal" role="tablist">
        {categories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={active === cat}
            className={`tab ${active === cat ? 'active' : ''}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="menu-grid" key={active}>
        {items.map((item, i) => (
          <article
            key={item.name}
            className="card pop-in"
            style={{ animationDelay: `${i * 45}ms` }}
          >
            {item.tag && <span className="card-tag">{item.tag}</span>}
            {item.image ? (
              <div className="card-image">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>
            ) : (
              <div className="card-emoji">{item.emoji}</div>
            )}
            <h3>{item.name}</h3>
            <p
              className={`card-desc ${expanded.has(item.name) ? 'expanded' : ''}`}
              onClick={() => toggleExpanded(item.name)}
              title={expanded.has(item.name) ? 'Click to collapse' : 'Click to read more'}
            >
              {item.desc}
            </p>
            <div className="card-footer">
              <span className="price">Rs. {item.price.toLocaleString()}</span>
              <span className="category">{item.category}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
