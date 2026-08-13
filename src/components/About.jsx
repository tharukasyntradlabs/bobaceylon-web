const features = [
  {
    emoji: '🌱',
    title: 'Quality',
    desc: 'Always fresh, natural, high-standard ingredients in every dish and drink.',
  },
  {
    emoji: '💰',
    title: 'Affordability',
    desc: 'Premium drinks and food at fair, accessible prices for everyone.',
  },
  {
    emoji: '💡',
    title: 'Innovation',
    desc: 'Continuously introducing new flavors, textures, and concepts.',
  },
  {
    emoji: '🤝',
    title: 'Customer Care',
    desc: 'Warm service and a memorable experience, every single visit.',
  },
  {
    emoji: '✅',
    title: 'Honesty',
    desc: 'Transparent ingredients and genuine value in everything we serve.',
  },
  {
    emoji: '♻️',
    title: 'Sustainability',
    desc: 'Eco-friendly practices and reducing waste wherever we can.',
  },
]

export default function About() {
  return (
    <section className="about section" id="about">
      <span className="section-eyebrow reveal">Our Values</span>
      <h2 className="section-title reveal">Why BobaCeylon?</h2>
      <p className="section-sub reveal">
        Born from a passion for fresh ingredients and authentic flavors,
        BobaCeylon grew from a small local venture into a trusted name for
        affordable, premium beverages and food in Sri Lanka.
      </p>
      <div className="features">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="feature reveal"
            style={{ transitionDelay: `${i * 70}ms` }}
          >
            <span className="feature-emoji">{f.emoji}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
