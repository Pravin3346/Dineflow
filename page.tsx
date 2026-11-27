const features = [
  {
    number: "01",
    title: "Digital menus",
    description: "Beautiful, mobile-friendly menus customers can open instantly with a table QR code."
  },
  {
    number: "02",
    title: "Seamless ordering",
    description: "Let guests choose dishes, customise quantities and send orders directly to the restaurant."
  },
  {
    number: "03",
    title: "Restaurant operations",
    description: "Bring table activity, kitchen orders and service requests into one organised workspace."
  }
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="/" aria-label="DineFlow home">
          DINE<span>FLOW</span>
        </a>
        <span className="nav-note">A smarter way to dine</span>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span className="dot" /> THE FUTURE OF DINING</div>
        <h1>Great dining.<br /><span>One seamless flow.</span></h1>
        <p className="hero-copy">
          Digital menus, effortless ordering and smarter restaurant operations —
          thoughtfully connected in one platform.
        </p>
        <a className="hero-link" href="#features">Discover DineFlow <span>↗</span></a>
        <div className="hero-bottom">
          <span>BUILT FOR THE MODERN RESTAURANT</span>
          <span>MENU · ORDER · SERVE</span>
        </div>
      </section>

      <section className="intro" id="features">
        <div>
          <p className="section-kicker">ONE CONNECTED EXPERIENCE</p>
          <h2>From the first scan<br />to the final bill.</h2>
        </div>
        <p className="intro-copy">
          DineFlow is being developed to make every step of a restaurant visit
          simpler for guests and easier for the people running the restaurant.
        </p>
      </section>

      <section className="features">
        {features.map((feature) => (
          <article className="feature-card" key={feature.number}>
            <span className="feature-number">{feature.number}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <footer className="footer">
        <a className="brand" href="/">DINE<span>FLOW</span></a>
        <span>© 2026 DineFlow. All rights reserved.</span>
      </footer>
    </main>
  );
}