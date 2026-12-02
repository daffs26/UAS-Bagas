import { useState } from 'react'
import Pic from '../components/Pic.jsx'
import { blogPosts } from '../data.js'
import { img } from '../images.js'

const CALENDAR_WEEKS = [
  [null, null, null, null, null, null, 1],
  [2, 3, 4, 5, 6, 7, 8],
  [9, 10, 11, 12, 13, 14, 15],
  [16, 17, 18, 19, 20, 21, 22],
  [23, 24, 25, 26, 27, 28, 29],
  [30, null, null, null, null, null, null],
]

const EXCERPT =
  'Often the subject of controversy among athletes and followers of a healthy lifestyle is disputes about the admissibility of drinking coffee before or after training.Contrary to popular belief, Lorem Ipsum is not simply'

export default function BlogCategory() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPosts = searchQuery.trim()
    ? blogPosts.filter((p) => p.title.toLowerCase().includes(searchQuery.trim().toLowerCase()))
    : blogPosts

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
          <h1 className="oy-banner-title mb-2">Uncategorized</h1>
          <nav aria-label="breadcrumb" className="oy-breadcrumb">
            <a href="#/">Home</a>
            <span className="mx-2">&gt;</span>
            <span>Uncategorized</span>
          </nav>
        </div>
      </section>

      {/* CATEGORY LIST + SIDEBAR */}
      <section className="py-section bg-white">
        <div className="container">
          <div className="row g-4 col-lg-10 mx-auto align-items-start">
            {/* POSTS LIST */}
            <div className="col-lg-8 d-flex flex-column gap-4">
              {filteredPosts.map((post, i) => (
                <article className="bc-card" key={post.slug}>
                  <a href={`#/blog/${post.slug}`} className="d-block text-decoration-none">
                    <Pic tone={i} h={340} icon="bi-newspaper" className="bd-featured-img" src={img(post.img)} alt={post.title} />
                  </a>
                  <div className="p-4">
                    <h4 className="bc-title mb-2">
                      <a href={`#/blog/${post.slug}`} className="text-reset text-decoration-none">
                        {post.title}
                      </a>
                    </h4>
                    <p className="bd-post-text mb-3">{EXCERPT}</p>
                    <a href={`#/blog/${post.slug}`} className="btn bc-readmore-btn">
                      Read More
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* SIDEBAR */}
            <aside className="col-lg-4 d-flex flex-column gap-4">
              <div className="bd-sidebar-box">
                <label className="form-label small text-muted mb-2" htmlFor="bc-search">
                  Search
                </label>
                <form className="d-flex gap-2" onSubmit={(e) => e.preventDefault()}>
                  <input
                    id="bc-search"
                    type="search"
                    className="form-control bd-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button type="submit" className="btn btn-info text-white rounded-1 px-3">
                    Search
                  </button>
                </form>
              </div>

              <div className="bd-sidebar-box">
                <h5 className="bd-box-title mb-3">Recent Posts</h5>
                <ul className="list-unstyled bd-recent-list mb-0">
                  {blogPosts.slice(0, 5).map((p) => (
                    <li key={p.slug}>
                      <a href={`#/blog/${p.slug}`}>{p.title}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bd-sidebar-box">
                <h5 className="bd-box-title mb-3">Recent Comments</h5>
                <p className="text-muted small mb-0">No comments to show.</p>
              </div>

              <div className="bd-sidebar-box">
                <h5 className="bd-box-title mb-3">Calendar</h5>
                <table className="bd-calendar w-100 text-center">
                  <thead>
                    <tr className="bd-cal-pink">
                      <th>M</th>
                      <th>T</th>
                      <th>W</th>
                      <th>T</th>
                      <th>F</th>
                      <th>S</th>
                      <th>S</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CALENDAR_WEEKS.map((week, wIdx) => (
                      <tr key={wIdx} className={wIdx >= 3 ? 'bd-cal-pink' : ''}>
                        {week.map((day, dIdx) => (
                          <td key={dIdx} className={day === 28 ? 'bd-cal-active' : ''}>
                            {day ?? ''}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="text-center small text-muted mt-2">November 2026</div>
                <a href="#/blog" className="small text-muted text-decoration-none d-inline-block mt-1">
                  &laquo; Aug
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}
