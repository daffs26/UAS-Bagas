import Pic from '../components/Pic.jsx'
import { img } from '../images.js'

const yachts = [
  {
    name: 'Manhattan Sky Tour',
    loc: 'CENTRAL CROATIA',
    rating: '4.5/5',
    price: 7500,
    img: 'home-two/exhibition-5.jpg',
  },
  {
    name: 'Rock, Mexico',
    loc: 'CENTRAL CROATIA',
    rating: '4.5/5',
    price: 7500,
    img: 'home/fleet-1.jpg',
  },
  {
    name: 'Seine River Eveningo',
    loc: 'CENTRAL CROATIA',
    rating: '4.5/5',
    price: 7500,
    img: 'shared/destination-3-bangladesh.jpg',
  },
  {
    name: 'Manhattan Sky Tourr',
    loc: 'CENTRAL CROATIA',
    rating: '4.5/5',
    price: 7500,
    img: 'home/fleet-3.jpg',
  },
  {
    name: 'Tour in New Yorko',
    loc: 'CENTRAL CROATIA',
    rating: '4.5/5',
    price: 7500,
    img: 'shared/destination-6-dubai-desert.jpg',
  },
  {
    name: 'Rome, Italy',
    loc: 'CENTRAL CROATIA',
    rating: '4.5/5',
    price: 7500,
    img: 'home-two/about.jpg',
  },
]

export default function OurYachts() {
  return (
    <main className="oy-page">
      {/* PAGE BANNER */}
      <section
        className="oy-banner text-white text-center d-flex align-items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(5,18,36,.18), rgba(5,18,36,.22)), url(${img('shared/page-banner.jpg')})`,
        }}
      >
        <div className="container">
          <h1 className="oy-banner-title mb-2">Our Yachts</h1>
          <nav aria-label="breadcrumb" className="oy-breadcrumb">
            <a href="#/">Home</a>
            <span className="mx-2">&gt;</span>
            <span>Our Yachts</span>
          </nav>
        </div>
      </section>

      {/* YACHT GRID */}
      <section className="py-section bg-white">
        <div className="container">
          <div className="row g-4 col-lg-10 mx-auto">
            {yachts.map((y, i) => (
              <div className="col-md-6 col-lg-4" key={y.name}>
                <article className="oy-card">
                  <div className="position-relative">
                    <Pic tone={i} h={190} icon="bi-tsunami" className="oy-card-img" src={img(y.img)} alt={y.name} />
                    <span className="oy-card-star" aria-hidden="true">
                      <i className="bi bi-star-fill" />
                    </span>
                  </div>
                  <div className="oy-card-body">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="oy-card-loc">{y.loc}</span>
                      <span className="oy-card-rating">{y.rating}</span>
                    </div>
                    <h6 className="oy-card-title mb-2">{y.name}</h6>
                    <p className="oy-card-specs mb-3">
                      12 Guests &middot; 6 Beds &middot; 2 Cabins &middot; 1
                      <br />
                      Bathroom
                    </p>
                    <div className="oy-card-price">${y.price} / week</div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
