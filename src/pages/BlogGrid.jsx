import Pic from '../components/Pic.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { blogPosts } from '../data.js'
import { img } from '../images.js'

const feedCards = [
  { slug: 'explorer-yacht-unveils-exciting-itinerary', title: 'Explorer yacht unveils exciting itinerary…', img: 'home/news-1.jpg', upper: true },
  { slug: 'enjoy-the-view-of-the-shore-from-a-yacht', title: 'Enjoy the view of the shore from a yacht…', img: 'home/news-2.jpg', upper: true },
  { slug: 'bahamas-announce-new-yacht-charter-tax', title: 'Bahamas announce new yacht charter tax…', img: 'home/news-3.jpg', upper: false },
  { slug: 'superyacht-set-to-join-the-charter-fleet', title: 'Superyacht set to join the charter fleet…', img: 'home/news-4.jpg', upper: false },
]

export default function BlogGrid() {
  const gridPosts = blogPosts.slice(0, 3)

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
          <h1 className="oy-banner-title mb-2">Our Blog</h1>
          <nav aria-label="breadcrumb" className="oy-breadcrumb">
            <a href="#/">Home</a>
            <span className="mx-2">&gt;</span>
            <span>Our Blog</span>
          </nav>
        </div>
      </section>

      {/* BLOG GRID */}
      <section className="py-section bg-white pb-4">
        <div className="container">
          <div className="row g-4 col-lg-10 mx-auto">
            {gridPosts.map((post, i) => (
              <div className="col-md-4" key={post.slug}>
                <article className="blog-card h2-blog-card">
                  <a href={`#/blog/${post.slug}`} className="d-block text-decoration-none">
                    <Pic tone={i + 1} h={200} icon="bi-newspaper" src={img(post.img)} alt={post.title} />
                  </a>
                  <div className="p-4">
                    <small className="text-muted d-block mb-2">tripzap</small>
                    <h6 className="h2-card-title mb-3">
                      <a href={`#/blog/${post.slug}`} className="text-reset text-decoration-none">
                        {post.title}
                      </a>
                    </h6>
                    <a href={`#/blog/${post.slug}`} className="text-muted text-decoration-none small fw-semibold">
                      Read More <i className="bi bi-arrow-right ms-1" />
                    </a>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR LATEST NEWS FEED */}
      <section className="py-section bg-white">
        <div className="container">
          <SectionTitle sub="Blogs & News" title="Our Latest News Feed" />
          <div className="row g-4 col-lg-10 mx-auto">
            <div className="col-lg-6">
              <a href="#/blog/top-gorgeous-yachts-in-the-history-of" className="d-block text-decoration-none">
                <div className="news-big">
                  <Pic tone={2} h={440} icon="bi-newspaper" src={img('home/news-big.jpg')} />
                  <div className="news-caption">
                    <span className="d-block small text-white-50 mb-2">Boat Trip</span>
                    <h4 className="fw-bold mb-0" style={{ fontFamily: 'var(--font-head)' }}>
                      Top Gorgeous Yachts In The History Of The Boat Sailing
                    </h4>
                  </div>
                </div>
              </a>
            </div>
            <div className="col-lg-6">
              <div className="row g-3">
                {feedCards.map((item, i) => (
                  <div className="col-sm-6" key={item.slug}>
                    <a href={`#/blog/${item.slug}`} className="d-block text-decoration-none text-reset h-100">
                      <article className="blog-card">
                        <Pic tone={i} h={135} icon="bi-newspaper" src={img(item.img)} alt={item.title} />
                        <div className="p-3">
                          <small className={`text-info d-block ${item.upper ? 'text-uppercase' : ''}`} style={{ fontSize: '0.7rem' }}>
                            Uncategorized
                          </small>
                          <h6 className="h2-card-title mt-1 mb-0" style={{ fontSize: '0.92rem' }}>
                            {item.title}
                          </h6>
                        </div>
                      </article>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
