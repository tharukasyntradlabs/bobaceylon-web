import logo from '../assets/bobaceylon-logo.png'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>
      <div className="hero-content">
        <span className="pill">
          <span className="pill-dot" />
          Freshness in every sip, happiness in every moment
        </span>
        <h1>
          Stay Sweet,
          <br />
          <span className="highlight">Stay Bubbly</span>
        </h1>
        <p>
          Handcrafted bubble tea, juicy burgers, wood-fired pizza, fresh
          mojitos and more — premium quality at honest prices, made with love
          in Sri Lanka.
        </p>
        <div className="hero-actions">
          <a href="#menu" className="btn">
            Explore the Menu
          </a>
          <a href="#visit" className="btn btn-outline">
            Find Our Cafe
          </a>
        </div>
        <div className="hero-stats">
          <div>
            <strong>25+</strong>
            <span>Menu Items</span>
          </div>
          <div className="stat-divider" />
          <div>
            <strong>6</strong>
            <span>Categories</span>
          </div>
          <div className="stat-divider" />
          <div>
            <strong>4.6★</strong>
            <span>Rating</span>
          </div>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="logo-ring">
          <img src={logo} alt="" className="hero-logo" />
        </div>
        <span className="float-emoji e1">🍔</span>
        <span className="float-emoji e2">🍕</span>
        <span className="float-emoji e3">🧋</span>
        <span className="float-emoji e4">🍹</span>
      </div>
    </section>
  )
}
