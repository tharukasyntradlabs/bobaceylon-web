const cards = [
  {
    icon: '📍',
    title: 'Location',
    lines: ['104 Station Road', 'Kelaniya, Sri Lanka'],
  },
  {
    icon: '🕐',
    title: 'Hours',
    lines: ['Mon–Fri: 9am – 10pm', 'Sat–Sun: 9.30am – 11pm', 'Holiday: 9.30am – 10pm'],
  },
  {
    icon: '📞',
    title: 'Contact',
    lines: ['+94 71 871 4872', 'bobaceylon@gmail.com'],
  },
]

export default function Visit() {
  return (
    <section className="visit section" id="visit">
      <span className="section-eyebrow reveal">Find Us</span>
      <h2 className="section-title reveal">Visit Us</h2>
      <p className="section-sub reveal">Come for the boba, stay for the vibes.</p>
      <div className="visit-grid">
        {cards.map((c, i) => (
          <div
            key={c.title}
            className="visit-card reveal"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <span className="visit-icon">{c.icon}</span>
            <h3>{c.title}</h3>
            <p>
              {c.lines.map((line) => (
                <span key={line} className="visit-line">
                  {line}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
