import Pic from '../components/Pic.jsx'
import Destinations from '../components/Destinations.jsx'
import Guides from '../components/Guides.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { img } from '../images.js'

const slides = [
  {
    img: 'home-two/hero-1.jpg',
    tone: 0,
    title: 'Boats and Yacht\nRental',
    text: 'Yachting is one of life’s greatest pleasures! We help create unforgettable yacht charters from start to finish.',
  },
  {
    img: 'home-two/hero-2.jpg',
    tone: 3,
    title: 'Sail Into The\nBlue Horizon',
    text: 'Yachting is one of life’s greatest pleasures! We help create unforgettable yacht charters from start to finish.',
  },
]

const testimonials = [
  [
    { name: 'Maydul Islam', meta: 'Nov 2022, Charter Sailboat' },
    { name: 'Mariya Soniya', meta: 'Nov 2022, Charter Sailboat' },
  ],
  [
    { name: 'Rakib Roni', meta: 'Dec 2022, Charter Yacht' },
    { name: 'Lisa J. Franco', meta: 'Jan 2023, Cabin Cruiser' },
  ],
]

const testiQuote =
  '"Thanks to Boaty\'s bookings attitudes durings charter week, we had amazing The Saronic Islands Floaty makes us Week a one-time I first rented a yacht Langong in 1999..."'

const whyUs = [
  { icon: 'bi-life-preserver', title: 'Skippered charter' },
  { icon: 'bi-compass', title: 'Skippered charter' },
  { icon: 'bi-person-badge', title: 'Super easy crud' },
  { icon: 'bi-basket', title: 'There’s whole crud' },
  { icon: 'bi-tsunami', title: 'Cabin cruiser' },
  { icon: 'bi-tools', title: 'Skippered Charter' },
  { icon: 'bi-water', title: 'Boat Sailing' },
  { icon: 'bi-award', title: '5Star Hotels' },
  { icon: 'bi-calendar2-check', title: 'Event Planning' },
]

const boats = [
  { name: 'Boats De La Presquile', loc: 'CENTRAL CROATIA', price: 7500 },
  { name: 'Aquavita Boats', loc: 'New York USA', price: 8500 },
  { name: 'Axioma Boats', loc: 'CENTRAL CROATIA', price: 7200 },
  { name: 'Alphas Yacht', loc: 'New York USA', price: 7600 },
  { name: 'Turners Yacht', loc: 'CENTRAL CROATIA', price: 6400 },
  { name: 'Bali Seagull', loc: 'New York USA', price: 7100 },
]

const plans = [
  { name: 'Basic Package', price: 55, disabledCount: 2 },
  { name: 'Regular Package', price: 60, disabledCount: 1 },
  { name: 'Deluxe Package', price: 80, disabledCount: 0 },
]

const planFeatures = [
  'Free breakfast',
  'Free Champagne',
  'Special Treatment',
  '24/7 Full Support',
  'Delicious dinar',
]

const posts = [
  {
    slug: 'explorer-yacht-unveils-exciting-itinerary',
    title: 'Jungles In Australia: Vermont’s Rugged, Retro Ski Mountain',
  },
  {
    slug: 'top-gorgeous-yachts-in-the-history-of',
    title: 'Top Gorgeous Yachts In The History Of The Boat Sailing',
  },
  {
    slug: 'bahamas-announce-new-yacht-charter-tax',
    title: 'Bahamas announce new yacht charter tax…',
  },
]

const loremShort =
  'Perfectly simple & easy to in our hour, when our...'

export default function HomeTwo() {
  return (
    <main className="h2-page">
      {/* HERO SLIDER */}
      <header id="heroTwo" className="carousel slide carousel-fade hero h2-hero" data-bs-ride="carousel" data-bs-interval="5000">
        <div className="carousel-inner">
          {slides.map((s, i) => (
            <div key={i} className={`carousel-item ${i === 0 ? 'active' : ''}`} style={{ height: 640 }}>
              <Pic tone={s.tone} h={640} icon="bi-tsunami" className="hero-bg" src={img(s.img)} />
              <div className="h2-hero-overlay" />
              <div className="container h2-hero-caption">
                <div className="col-lg-6">
                  <h1 className="h2-hero-title">{s.title}</h1>
                  <p className="h2-hero-text">{s.text}</p>
                  <div className="d-flex align-items-center gap-3 mt-4">
                    <a href="#yacht-rent" className="btn h2-hero-btn">
                      Discover More
                    </a>
                    <a href="#about" className="h2-hero-play" aria-label="Play introduction video">
                      <i className="bi bi-play-fill" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#heroTwo" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroTwo" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </header>

      {/* WHO WE ARE + BOOK FOR ACTIVITIES */}
      <section id="about" className="py-section">
        <div className="container">
          <div className="col-lg-10 mx-auto">
            <div className="row g-4 align-items-stretch">
              <div className="col-lg-8">
                <div className="row g-4 align-items-center mb-3">
                  <div className="col-md-5">
                    <Pic tone={1} h={170} icon="bi-life-preserver" src={img('home-two/about.jpg')} />
                  </div>
                  <div className="col-md-7">
                    <span className="sub-title sub-title-right">Who We Are</span>
                    <h4 className="h2-about-title mt-1 mb-3">
                      Welcome to Sailing! Best Water Sports Agency in Thailand.
                    </h4>
                    <a href="#yacht-rent" className="h2-play-ring" aria-label="Play video">
                      <span>Play</span>
                    </a>
                  </div>
                </div>
                <p className="h2-dropcap text-muted small mb-3">
                  Yachts are places of entertainment, discovery and relaxation. Yacht rentals
                  here adventure of a lifetime awaits you on control tomorrow with liberty
                  established in 1999 power choiceand when nothing prevents being able mind.
                </p>
                <a href="#destinations" className="h2-more-link">
                  More About Us <i className="bi bi-arrow-right ms-1" />
                </a>
              </div>

              <div className="col-lg-4">
                <div className="h2-booking-tall">
                  <BookingCard />
                </div>
              </div>
            </div>

            <div className="row g-4 mt-4">
              {[0, 1, 2].map((i) => (
                <div className="col-md-4" key={i}>
                  <BookingCard />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Destinations />

      {/* TESTIMONIAL (carousel) */}
      <section
        className="py-section testi-section text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(5,20,42,.15), rgba(5,20,42,.2)), url(${img('home-two/testimonial-bg.jpg')}), linear-gradient(135deg, #0a2540, #1a8fd1)`,
        }}
      >
        <div className="container">
          <SectionTitle sub="Testimonial" title="What Are Customer Says?" light />
          <div id="testiCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="5000">
            <div className="carousel-inner pb-5">
              {testimonials.map((pair, idx) => (
                <div key={idx} className={`carousel-item ${idx === 0 ? 'active' : ''}`}>
                  <div className="row g-4 col-lg-10 mx-auto">
                    {pair.map((t, i) => (
                      <div className="col-lg-6" key={t.name}>
                        <div className="h2-testi-card d-flex gap-3 align-items-start">
                          <div className="h2-testi-left text-center">
                            <Pic
                              tone={idx * 2 + i}
                              h={88}
                              icon="bi-person-fill"
                              className="h2-testi-avatar"
                              src={img(`home-two/testimonial-${idx * 2 + i + 1}.jpg`)}
                            />
                            <div className="h2-testi-stars mt-2">
                              {[...Array(5)].map((_, k) => (
                                <i key={k} className="bi bi-star-fill" />
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="h2-testi-quote mb-3">{testiQuote}</p>
                            <strong className="h2-testi-name d-block">{t.name}</strong>
                            <small className="h2-testi-meta">{t.meta}</small>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="carousel-indicators dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  data-bs-target="#testiCarousel"
                  data-bs-slide-to={i}
                  className={i === 0 ? 'active' : ''}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-section">
        <div className="container">
          <SectionTitle sub="What We Do" title="Whay Choose US" />
          <div className="row g-4 col-lg-10 mx-auto">
            {whyUs.map((item, i) => (
              <div className="col-md-6 col-lg-4" key={i}>
                <div className="h2-why-card d-flex gap-3 align-items-start">
                  <div className="h2-why-icon">
                    <i className={`bi ${item.icon}`} />
                  </div>
                  <div>
                    <h6 className="h2-card-title mb-1">{item.title}</h6>
                    <small className="text-muted">{loremShort}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YACHT LIST */}
      <section id="yacht-rent" className="py-section bg-soft">
        <div className="container">
          <SectionTitle sub="Book Today" title="Yacht & Boats For All Seasons" />
          <div className="row g-4 col-lg-10 mx-auto">
            {boats.map((b, i) => (
              <div className="col-lg-6" key={b.name}>
                <div className="h2-boat-card d-flex">
                  <div className="h2-boat-img-wrap position-relative">
                    <Pic tone={i} h={175} icon="bi-tsunami" className="h2-boat-thumb" src={img(`home-two/boat-${i + 1}.jpg`)} />
                    <button
                      type="button"
                      className="h2-boat-fav"
                      aria-label={`Save ${b.name} to favorites`}
                      onClick={(e) => e.currentTarget.classList.toggle('is-active')}
                    >
                      <i className="bi bi-heart" />
                    </button>
                  </div>
                  <div className="p-3 flex-grow-1 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex justify-content-between align-items-center small mb-1">
                        <span className="text-muted text-uppercase" style={{ fontSize: '0.72rem', letterSpacing: '0.4px' }}>
                          {b.loc}
                        </span>
                        <span className="fw-semibold" style={{ fontSize: '0.78rem' }}>
                          <i className="bi bi-star-fill text-info me-1" /> 4.5/5
                        </span>
                      </div>
                      <h6 className="h2-card-title my-1">{b.name}</h6>
                      <small className="text-muted d-block" style={{ fontSize: '0.78rem' }}>
                        12 Guests &middot; 6 Beds &middot; 2 Cabins &middot;
                        <br />1 Bathroom
                      </small>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-2 pt-1">
                      <span className="price">${b.price} / week</span>
                      <a href="#/contact" className="btn btn-info text-white btn-sm rounded-1 px-3 py-2">
                        Book Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXHIBITION */}
      <section className="py-section bg-navy text-white">
        <div className="container">
          <div className="col-lg-10 mx-auto">
            <span className="sub-title sub-title-right">Latest Model</span>
            <h2 className="section-title text-white mb-4" style={{ maxWidth: 460 }}>
              Explore the beauty of our exhibition.
            </h2>
            <div className="row g-3">
              <div className="col-md-6">
                <Pic tone={1} h={235} icon="bi-image" src={img('home-two/exhibition-1.jpg')} />
              </div>
              <div className="col-md-6">
                <Pic tone={0} h={235} icon="bi-image" src={img('home-two/exhibition-2.jpg')} />
              </div>
              <div className="col-md-4">
                <Pic tone={2} h={175} icon="bi-image" src={img('home-two/exhibition-3.jpg')} />
              </div>
              <div className="col-md-4">
                <Pic tone={3} h={175} icon="bi-image" src={img('home-two/exhibition-4.jpg')} />
              </div>
              <div className="col-md-4">
                <Pic tone={4} h={175} icon="bi-image" src={img('home-two/exhibition-5.jpg')} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Guides />

      {/* PRICING */}
      <section className="py-section bg-soft">
        <div className="container">
          <SectionTitle sub="Pricing Plan" title="Choose Your Pricing Plan" />
          <div className="row g-4 justify-content-center col-lg-10 mx-auto">
            {plans.map((p) => (
              <div className="col-md-6 col-lg-4" key={p.name}>
                <div className="h2-price-card">
                  <h6 className="h2-card-title mb-3">{p.name}</h6>
                  <div className="h2-price-amount pb-3 mb-3">
                    <span className="h2-currency">$</span>
                    <span className="h2-num">{p.price}</span>
                    <small> / Week</small>
                  </div>
                  <ul className="list-unstyled my-4">
                    {planFeatures.map((label, idx) => {
                      const strike = idx >= planFeatures.length - p.disabledCount && idx === 3
                        ? true
                        : p.disabledCount === 2 && idx >= 3
                      return (
                        <li key={label} className={`mb-2 small ${strike ? 'text-decoration-line-through opacity-50' : ''}`}>
                          <i className="bi bi-arrow-right me-2 h2-price-arrow" />
                          {label}
                        </li>
                      )
                    })}
                  </ul>
                  <a href="#/contact" className="btn h2-price-btn w-100 rounded-1">
                    Choose Plan
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" className="py-section">
        <div className="container">
          <div className="col-lg-10 mx-auto">
            <span className="sub-title sub-title-right">Latest Blog</span>
            <h2 className="section-title mb-4">Recent blog &amp; articles</h2>
            <div className="row g-4">
              {posts.map((p, i) => (
                <div className="col-md-4" key={p.title}>
                  <article className="blog-card h2-blog-card">
                    <a href={`#/blog/${p.slug}`} className="d-block text-decoration-none">
                      <Pic tone={i + 2} h={200} icon="bi-newspaper" src={img(`home-two/blog-${i + 1}.jpg`)} />
                    </a>
                    <div className="p-4">
                      <small className="text-muted d-block mb-2">tripzap</small>
                      <h6 className="h2-card-title mb-3">
                        <a href={`#/blog/${p.slug}`} className="text-reset text-decoration-none">
                          {p.title}
                        </a>
                      </h6>
                      <a href={`#/blog/${p.slug}`} className="text-muted text-decoration-none small fw-semibold">
                        Read More <i className="bi bi-arrow-right ms-1" />
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function BookingCard() {
  return (
    <form className="booking-card h2-booking-card" onSubmit={(e) => e.preventDefault()}>
      <h6 className="h2-card-title text-center mb-3">Book For Activities</h6>
      <select className="form-select mb-3" defaultValue="Boat Meters" aria-label="Select boat activity">
        <option value="Boat Meters">Boat Meters</option>
        <option value="Saab">Saab</option>
        <option value="Opel">Opel</option>
        <option value="Audi">Audi</option>
      </select>
      <button className="btn btn-info text-white w-100 rounded-1">Start Booking</button>
    </form>
  )
}
