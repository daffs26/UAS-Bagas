import { useEffect, useState } from 'react'
import Pic from '../components/Pic.jsx'
import { destinationBoats } from '../data.js'
import { img } from '../images.js'

const FAVORITES_KEY = 'tripzap_favorite_boats'
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function loadFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function DestinationDetails() {
  const [favorites, setFavorites] = useState(loadFavorites)
  const [bookingBoat, setBookingBoat] = useState(null)
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    checkIn: '',
    weeks: 1,
    guests: 4,
    notes: '',
  })
  const [bookingError, setBookingError] = useState('')
  const [bookingSuccess, setBookingSuccess] = useState(null)
  const [lastSubmitAt, setLastSubmitAt] = useState(0)

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
    } catch {
      // Ignore storage quota errors in restricted browsing modes.
    }
  }, [favorites])

  useEffect(() => {
    if (!bookingBoat) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setBookingBoat(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [bookingBoat])

  const toggleFavorite = (boatId) => {
    setFavorites((prev) =>
      prev.includes(boatId) ? prev.filter((id) => id !== boatId) : [...prev, boatId]
    )
  }

  const openBooking = (boat) => {
    setBookingBoat(boat)
    setBookingError('')
    setBookingSuccess(null)
    setBookingForm((prev) => ({
      ...prev,
      weeks: 1,
      guests: Math.min(prev.guests || 4, boat.guests),
    }))
  }

  const closeBooking = () => {
    setBookingBoat(null)
    setBookingError('')
    setBookingSuccess(null)
  }

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    if (!bookingBoat) return

    const now = Date.now()
    if (now - lastSubmitAt < 5000) {
      setBookingError('Please wait a few seconds before submitting another booking request.')
      return
    }

    const trimmedName = bookingForm.name.trim().slice(0, 80)
    const trimmedEmail = bookingForm.email.trim().slice(0, 120)
    const trimmedNotes = bookingForm.notes.trim().slice(0, 300)
    const weeks = Math.max(1, Math.min(12, Number(bookingForm.weeks) || 1))
    const guests = Math.max(1, Math.min(bookingBoat.guests, Number(bookingForm.guests) || 1))

    if (trimmedName.length < 2) {
      setBookingError('Please enter your full name (at least 2 characters).')
      return
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setBookingError('Please enter a valid email address.')
      return
    }
    if (!bookingForm.checkIn) {
      setBookingError('Please select a departure date.')
      return
    }

    setLastSubmitAt(now)
    setBookingError('')
    setBookingSuccess({
      ref: `TZ-${String(now).slice(-6)}`,
      boatName: bookingBoat.name,
      customerName: trimmedName,
      email: trimmedEmail,
      checkIn: bookingForm.checkIn,
      weeks,
      guests,
      notes: trimmedNotes,
      total: bookingBoat.price * weeks,
    })
  }

  return (
    <main>
      <section id="destination-fleet" className="dest-list-section bg-soft">
        <div className="container">
          <div className="text-center mb-5">
            <span className="sub-title sub-title-lined">Book Today</span>
            <h1 className="section-title mt-1">Yacht &amp; Boats For All Seasons</h1>
          </div>

          <div className="row g-4">
            {destinationBoats.map((boat, index) => {
              const isFav = favorites.includes(boat.id)
              return (
                <div className="col-lg-6" key={boat.id}>
                  <article className="boat-detail-card">
                    <Pic
                      tone={index}
                      h={205}
                      icon="bi-tsunami"
                      className="boat-detail-thumb"
                      src={img(boat.img)}
                      alt={boat.name}
                    />
                    <div className="boat-detail-body">
                      <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
                        <span className="boat-loc-label">{boat.loc}</span>
                        <div className="d-flex align-items-center gap-1">
                          <span className="small fw-semibold text-dark">
                            <i className="bi bi-star-fill text-info me-1" />
                            {boat.rating}
                          </span>
                          <button
                            type="button"
                            className={`fav-heart-btn ${isFav ? 'is-favorite' : ''}`}
                            aria-label={isFav ? `Remove ${boat.name} from favorites` : `Add ${boat.name} to favorites`}
                            aria-pressed={isFav}
                            onClick={() => toggleFavorite(boat.id)}
                          >
                            <i className={`bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}`} />
                          </button>
                        </div>
                      </div>

                      <h5 className="boat-detail-title mb-2">{boat.name}</h5>
                      <p className="boat-detail-specs mb-3">
                        {boat.guests} Guests . {boat.beds} Beds . {boat.cabins} Cabins . {boat.bathrooms} Bathroom
                      </p>

                      <div className="d-flex justify-content-between align-items-center gap-2 mt-auto">
                        <span className="boat-detail-price">${boat.price} / week</span>
                        <button
                          type="button"
                          className="btn btn-outline-info btn-sm px-3 fw-semibold boat-book-btn"
                          onClick={() => openBooking(boat)}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {bookingBoat && (
        <div
          className="booking-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bookingModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBooking()
          }}
        >
          <div className="booking-modal-card">
            <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
              <div>
                <span className="text-info small fw-semibold text-uppercase">{bookingBoat.loc}</span>
                <h4 id="bookingModalTitle" className="fw-bold mb-1" style={{ fontFamily: 'var(--font-head)' }}>
                  Book {bookingBoat.name}
                </h4>
                <small className="text-muted">
                  ${bookingBoat.price} / week · Up to {bookingBoat.guests} Guests
                </small>
              </div>
              <button
                type="button"
                className="btn btn-light booking-close-btn"
                aria-label="Close booking modal"
                onClick={closeBooking}
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>

            {bookingSuccess ? (
              <div className="bg-soft rounded-3 p-4">
                <div className="d-flex align-items-center gap-2 text-success fw-bold mb-2">
                  <i className="bi bi-check-circle-fill fs-5" />
                  <span>Booking Request Confirmed</span>
                </div>
                <p className="small text-muted mb-3">
                  Reference <strong>{bookingSuccess.ref}</strong> has been recorded for{' '}
                  <strong>{bookingSuccess.boatName}</strong>.
                </p>
                <ul className="list-unstyled small mb-4">
                  <li className="mb-1"><strong>Guest:</strong> {bookingSuccess.customerName} ({bookingSuccess.email})</li>
                  <li className="mb-1"><strong>Departure:</strong> {bookingSuccess.checkIn}</li>
                  <li className="mb-1"><strong>Duration:</strong> {bookingSuccess.weeks} week(s) · {bookingSuccess.guests} guest(s)</li>
                  <li><strong>Estimated Total:</strong> ${bookingSuccess.total.toLocaleString('en-US')}</li>
                </ul>
                <button type="button" className="btn btn-info text-white w-100" onClick={closeBooking}>
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} noValidate>
                {bookingError && (
                  <div className="alert alert-danger py-2 small" role="alert">
                    {bookingError}
                  </div>
                )}

                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold" htmlFor="bookName">Full Name</label>
                    <input
                      id="bookName"
                      type="text"
                      className="form-control"
                      placeholder="Your name"
                      maxLength={80}
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm((f) => ({ ...f, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold" htmlFor="bookEmail">Email Address</label>
                    <input
                      id="bookEmail"
                      type="email"
                      className="form-control"
                      placeholder="you@example.com"
                      maxLength={120}
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm((f) => ({ ...f, email: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold" htmlFor="bookDate">Departure Date</label>
                    <input
                      id="bookDate"
                      type="date"
                      className="form-control"
                      value={bookingForm.checkIn}
                      onChange={(e) => setBookingForm((f) => ({ ...f, checkIn: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold" htmlFor="bookWeeks">Weeks</label>
                    <input
                      id="bookWeeks"
                      type="number"
                      min={1}
                      max={12}
                      className="form-control"
                      value={bookingForm.weeks}
                      onChange={(e) => setBookingForm((f) => ({ ...f, weeks: e.target.value }))}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold" htmlFor="bookGuests">Guests</label>
                    <input
                      id="bookGuests"
                      type="number"
                      min={1}
                      max={bookingBoat.guests}
                      className="form-control"
                      value={bookingForm.guests}
                      onChange={(e) => setBookingForm((f) => ({ ...f, guests: e.target.value }))}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold" htmlFor="bookNotes">Special Requests</label>
                    <textarea
                      id="bookNotes"
                      rows={2}
                      maxLength={300}
                      className="form-control"
                      placeholder="Optional itinerary or catering preferences"
                      value={bookingForm.notes}
                      onChange={(e) => setBookingForm((f) => ({ ...f, notes: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center border-top pt-3 mt-4">
                  <div>
                    <small className="text-muted d-block">Estimated Total</small>
                    <strong className="text-info fs-5">
                      ${(bookingBoat.price * Math.max(1, Math.min(12, Number(bookingForm.weeks) || 1))).toLocaleString('en-US')}
                    </strong>
                  </div>
                  <div className="d-flex gap-2">
                    <button type="button" className="btn btn-outline-secondary" onClick={closeBooking}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-info text-white px-4 fw-semibold">
                      Confirm Booking
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
