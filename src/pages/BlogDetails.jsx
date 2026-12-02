import { useState } from 'react'
import Pic from '../components/Pic.jsx'
import { blogPosts } from '../data.js'
import { img } from '../images.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const CALENDAR_WEEKS = [
  [null, null, null, null, null, null, 1],
  [2, 3, 4, 5, 6, 7, 8],
  [9, 10, 11, 12, 13, 14, 15],
  [16, 17, 18, 19, 20, 21, 22],
  [23, 24, 25, 26, 27, 28, 29],
  [30, null, null, null, null, null, null],
]

export default function BlogDetails({ slug }) {
  const post = blogPosts.find((p) => p.slug === slug) || blogPosts[2]

  const [searchQuery, setSearchQuery] = useState('')
  const [comments, setComments] = useState([])
  const [form, setForm] = useState({ comment: '', name: '', email: '', website: '', saveInfo: false })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [lastSubmitAt, setLastSubmitAt] = useState(0)

  const filteredPosts = searchQuery.trim()
    ? blogPosts.filter((p) => p.title.toLowerCase().includes(searchQuery.trim().toLowerCase()))
    : blogPosts.slice(0, 5)

  const handleCommentSubmit = (e) => {
    e.preventDefault()
    const now = Date.now()
    if (now - lastSubmitAt < 5000) {
      setError('Please wait a few seconds before posting another comment.')
      return
    }

    const commentText = form.comment.trim().slice(0, 800)
    const name = form.name.trim().slice(0, 80)
    const email = form.email.trim().slice(0, 120)

    if (commentText.length < 3) {
      setError('Please enter your comment.')
      return
    }
    if (name.length < 2) {
      setError('Please enter your name.')
      return
    }
    if (!EMAIL_REGEX.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setLastSubmitAt(now)
    setError('')
    setComments((prev) => [{ id: now, name, text: commentText, postTitle: post.title }, ...prev])
    setSuccess('Your comment has been posted.')
    setForm((prev) => ({
      ...prev,
      comment: '',
      ...(prev.saveInfo ? {} : { name: '', email: '', website: '' }),
    }))
  }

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
          <h1 className="oy-banner-title mb-2">{post.title}</h1>
          <nav aria-label="breadcrumb" className="oy-breadcrumb">
            <a href="#/">Home</a>
            <span className="mx-2">&gt;</span>
            <span>{post.title}</span>
          </nav>
        </div>
      </section>

      {/* BLOG DETAIL + SIDEBAR */}
      <section className="py-section bg-white">
        <div className="container">
          <div className="row g-4 col-lg-10 mx-auto align-items-start">
            {/* MAIN ARTICLE */}
            <div className="col-lg-8">
              <article className="bd-article">
                <Pic tone={2} h={400} icon="bi-newspaper" className="bd-featured-img" src={img(post.img)} alt={post.title} />

                <div className="bd-article-body">
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="bd-meta-pill">
                      <i className="bi bi-calendar3 text-info me-2" />
                      {post.date}
                    </span>
                    <span className="bd-meta-pill">
                      <i className="bi bi-chat-dots-fill text-info me-2" />
                      {comments.length} Comments
                    </span>
                  </div>

                  <hr className="bd-divider my-3" />

                  <h2 className="bd-post-title mb-3">{post.title}</h2>
                  <p className="bd-post-text">
                    Often the subject of controversy among athletes and followers of a healthy lifestyle is disputes
                    about the admissibility of drinking coffee before or after training. Contrary to popular belief,
                    Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from
                    45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney
                    College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem
                    Ipsum passage, and going through the cites of the word in classical literature, discovered the
                    undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of &ldquo;de Finibus
                    Bonorum et Malorum&rdquo; (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a
                    treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem
                    Ipsum, &ldquo;Lorem ipsum dolor sit amet..&rdquo;, comes from a line in section 1.10.32.
                  </p>
                  <p className="bd-post-text mb-4">
                    The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those
                    interested. Sections 1.10.32 and 1.10.33 from &ldquo;de Finibus Bonorum et Malorum&rdquo; by Cicero are also
                    reproduced in their exact original form, accompanied by English versions from the 1914
                    translation by H. Rackham.
                  </p>

                  <div className="d-flex align-items-center gap-2 pt-2">
                    <strong className="small text-dark">Categories:</strong>
                    <a href="#/blog/category/uncategorized" className="bd-cat-badge text-decoration-none">
                      {post.category}
                    </a>
                  </div>
                </div>
              </article>

              {/* LEAVE A REPLY */}
              <div className="bd-reply-box mt-4">
                <h4 className="bd-box-title mb-1">Leave a Reply</h4>
                <p className="text-muted small mb-4">
                  Your email address will not be published. Required fields are marked *
                </p>

                {error && (
                  <div className="alert alert-danger py-2 small mb-3" role="alert">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="alert alert-success py-2 small mb-3" role="status">
                    {success}
                  </div>
                )}

                <form onSubmit={handleCommentSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label small text-muted" htmlFor="bd-comment">
                      Comment *
                    </label>
                    <textarea
                      id="bd-comment"
                      rows="6"
                      className="form-control bd-input"
                      value={form.comment}
                      onChange={(e) => setForm({ ...form, comment: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small text-muted" htmlFor="bd-name">
                      Name *
                    </label>
                    <input
                      id="bd-name"
                      type="text"
                      className="form-control bd-input bd-input-sm"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small text-muted" htmlFor="bd-email">
                      Email *
                    </label>
                    <input
                      id="bd-email"
                      type="email"
                      className="form-control bd-input bd-input-sm"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small text-muted" htmlFor="bd-website">
                      Website
                    </label>
                    <input
                      id="bd-website"
                      type="url"
                      className="form-control bd-input bd-input-sm"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                    />
                  </div>
                  <div className="form-check mb-4">
                    <input
                      id="bd-save"
                      type="checkbox"
                      className="form-check-input"
                      checked={form.saveInfo}
                      onChange={(e) => setForm({ ...form, saveInfo: e.target.checked })}
                    />
                    <label className="form-check-label small text-muted" htmlFor="bd-save">
                      Save my name, email, and website in this browser for the next time I comment.
                    </label>
                  </div>
                  <button type="submit" className="btn bd-submit-btn">
                    Post Comment
                  </button>
                </form>
              </div>
            </div>

            {/* SIDEBAR */}
            <aside className="col-lg-4 d-flex flex-column gap-4">
              {/* Search */}
              <div className="bd-sidebar-box">
                <label className="form-label small text-muted mb-2" htmlFor="bd-search">
                  Search
                </label>
                <form
                  className="d-flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault()
                  }}
                >
                  <input
                    id="bd-search"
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

              {/* Recent Posts */}
              <div className="bd-sidebar-box">
                <h5 className="bd-box-title mb-3">Recent Posts</h5>
                <ul className="list-unstyled bd-recent-list mb-0">
                  {filteredPosts.length > 0 ? (
                    filteredPosts.map((p) => (
                      <li key={p.slug}>
                        <a
                          href={`#/blog/${p.slug}`}
                          className={p.slug === post.slug ? 'text-info fw-semibold' : ''}
                        >
                          {p.title}
                        </a>
                      </li>
                    ))
                  ) : (
                    <li className="text-muted small">No matching posts found.</li>
                  )}
                </ul>
              </div>

              {/* Recent Comments */}
              <div className="bd-sidebar-box">
                <h5 className="bd-box-title mb-3">Recent Comments</h5>
                {comments.length === 0 ? (
                  <p className="text-muted small mb-0">No comments to show.</p>
                ) : (
                  <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                    {comments.map((c) => (
                      <li key={c.id} className="small text-muted">
                        <strong className="text-dark">{c.name}</strong>: {c.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Calendar */}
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
                          <td key={dIdx} className={day === 27 ? 'bd-cal-active' : ''}>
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
