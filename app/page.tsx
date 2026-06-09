const services = [
  {
    name: "Bath & Brush",
    details: "A fresh bath, blow dry, brush-out, and finishing spritz for a clean coat and happy pet.",
  },
  {
    name: "Haircuts",
    details: "Breed-aware trims, tidy-ups, and full grooms shaped around your pet's coat and comfort.",
  },
  {
    name: "Nail Care",
    details: "Nail trims and smoothing to help paws feel better on walks, floors, and furniture.",
  },
  {
    name: "Puppy Introductions",
    details: "Gentle first visits that help young pets learn the grooming table at an easy pace.",
  },
];

const careNotes = [
  "One-on-one attention from check-in to pick-up",
  "Calm handling for pets who need a little extra patience",
  "Clean, bright salon space in North Ridgeville",
  "Clear coat-care guidance before you head home",
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Paws and Spa Pet Salon home">
            <span className="brand-mark">P</span>
            <span>
              <strong>Paws & Spa</strong>
              <small>Pet Salon</small>
            </span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#visit">Visit</a>
            <a href="tel:+14405292299">Call</a>
          </div>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">North Ridgeville, Ohio pet grooming</p>
          <h1>Paws & Spa Pet Salon</h1>
          <p className="hero-copy">
            A clean, caring grooming salon for fresh coats, tidy paws, and pets
            who deserve a calmer spa day.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button primary" href="tel:+14405292299">
              Call to book
            </a>
            <a
              className="button secondary"
              href="https://www.google.com/maps/search/?api=1&query=33109%20Center%20Ridge%20Rd%2C%20North%20Ridgeville%2C%20OH%2044039"
              target="_blank"
              rel="noreferrer"
            >
              Get directions
            </a>
          </div>
        </div>
      </section>

      <section className="quick-info" aria-label="Salon contact information">
        <div>
          <span>Call</span>
          <a href="tel:+14405292299">(440) 529-2299</a>
        </div>
        <div>
          <span>Find us</span>
          <p>33109 Center Ridge Rd, North Ridgeville, OH 44039</p>
        </div>
        <div>
          <span>Best for</span>
          <p>Dogs, coat care, trims, baths, and tidy paws</p>
        </div>
      </section>

      <section className="intro section-band">
        <div className="section-label">Local care</div>
        <div className="intro-copy">
          <h2>Grooming that feels personal, practical, and polished.</h2>
          <p>
            Paws & Spa Pet Salon gives North Ridgeville pets a friendly place to
            get cleaned up without the rushed, one-size-fits-all feeling. Every
            visit starts with what your pet needs: coat condition, temperament,
            lifestyle, and the look you want to keep up at home.
          </p>
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-heading">
          <p className="eyebrow">Salon services</p>
          <h2>Fresh, tidy, comfortable.</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.name}>
              <h3>{service.name}</h3>
              <p>{service.details}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="care section-band">
        <div className="care-panel">
          <p className="eyebrow">Why clients come back</p>
          <h2>A softer salon rhythm for pets and their people.</h2>
          <p>
            Good grooming is part haircut, part coat health, and part trust.
            This site makes it easy for new clients to understand the salon,
            call for an appointment, and arrive with the right expectations.
          </p>
        </div>
        <ul className="care-list" aria-label="Care highlights">
          {careNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>

      <section className="visit" id="visit">
        <div className="visit-copy">
          <p className="eyebrow">Plan your visit</p>
          <h2>Ready for a cleaner coat and happier paws?</h2>
          <p>
            Call the salon to ask about availability, coat-specific grooming,
            and appointment timing. Prices and visit length can vary by pet
            size, coat condition, and requested service.
          </p>
        </div>
        <div className="visit-card">
          <span>Address</span>
          <p>33109 Center Ridge Rd<br />North Ridgeville, OH 44039</p>
          <span>Phone</span>
          <a href="tel:+14405292299">(440) 529-2299</a>
          <div className="visit-actions">
            <a className="button primary" href="tel:+14405292299">
              Book by phone
            </a>
            <a
              className="button secondary dark"
              href="https://www.google.com/maps/search/?api=1&query=33109%20Center%20Ridge%20Rd%2C%20North%20Ridgeville%2C%20OH%2044039"
              target="_blank"
              rel="noreferrer"
            >
              Open map
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
