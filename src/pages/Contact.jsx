import { useState } from 'react'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(null)
  const [lastSubmitAt, setLastSubmitAt] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()
    const now = Date.now()
    if (now - lastSubmitAt < 5000) {
      setError('Please wait a few seconds before sending another message.')
      return
    }

    const name = form.name.trim().slice(0, 80)
    const email = form.email.trim().slice(0, 120)
    const subject = form.subject.trim().slice(0, 140)
    const message = form.message.trim().slice(0, 800)

    if (name.length < 2) {
      setError('Please enter your name.')
      return
    }
    if (!EMAIL_REGEX.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (subject.length < 2) {
      setError('Please enter a subject.')
      return
    }
    if (message.length < 5) {
      setError('Please enter your message.')
      return
    }

    setLastSubmitAt(now)
    setError('')
    setSubmitted({ name, email, subject })
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <main className="contact-page">
      <section className="contact-ref-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="sub-title sub-title-lined">Contact</span>
            <h1 className="section-title mt-1">Send Your Message</h1>
          </div>

          <div className="row g-5 align-items-stretch">
            <div className="col-lg-6">
              <h2 className="contact-form-heading mb-4">Contact form</h2>

              {submitted ? (
                <div className="contact-ref-success" role="status">
                  <div className="d-flex align-items-center gap-2 text-info fw-bold mb-2">
                    <i className="bi bi-check-circle-fill fs-5" />
                    <span>Message Sent</span>
                  </div>
                  <p className="text-muted small mb-3">
                    Thank you, <strong>{submitted.name}</strong>. Your message regarding{' '}
                    <strong>{submitted.subject}</strong> has been received. We will reply to{' '}
                    <strong>{submitted.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    className="btn contact-ref-submit"
                    onClick={() => setSubmitted(null)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {error && (
                    <div className="alert alert-danger py-2 small mb-3" role="alert">
                      {error}
                    </div>
                  )}

                  <div className="row g-3">
                    <div className="col-sm-6">
                      <label className="visually-hidden" htmlFor="contactName">Name</label>
                      <input
                        id="contactName"
                        type="text"
                        className="form-control contact-ref-input"
                        placeholder="Name"
                        maxLength={80}
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="col-sm-6">
                      <label className="visually-hidden" htmlFor="contactEmail">Email</label>
                      <input
                        id="contactEmail"
                        type="email"
                        className="form-control contact-ref-input"
                        placeholder="Email"
                        maxLength={120}
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="visually-hidden" htmlFor="contactSubject">Subject</label>
                      <input
                        id="contactSubject"
                        type="text"
                        className="form-control contact-ref-input"
                        placeholder="Subject"
                        maxLength={140}
                        value={form.subject}
                        onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="visually-hidden" htmlFor="contactMessage">Message</label>
                      <textarea
                        id="contactMessage"
                        rows={4}
                        className="form-control contact-ref-input"
                        placeholder="Message"
                        maxLength={800}
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <button type="submit" className="btn contact-ref-submit w-100">
                        Submit Message
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>

            <div className="col-lg-6">
              <div className="contact-ref-map">
                <iframe
                  title="Tripzap Location on Google Maps"
                  src="https://maps.google.com/maps?q=London+Eye,+Riverside+Building,+London+SE1+7PB,+UK&t=&z=11&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
